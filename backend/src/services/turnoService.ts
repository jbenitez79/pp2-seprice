import { prisma } from '../config/db';

export type Especialidad = 'GENERAL' | 'FISIO_KINESIOLOGIA' | 'SALUD_MENTAL';

export interface ReservarTurnoDTO {
  dniPaciente: string;
  especialidad: Especialidad;
  fechaHora: Date;
}

export class TurnoService {
  static getDuracion(especialidad: Especialidad): number {
    switch (especialidad) {
      case 'FISIO_KINESIOLOGIA': return 25;
      case 'SALUD_MENTAL': return 30;
      case 'GENERAL':
      default: return 15;
    }
  }

  static async reservarTurno(data: ReservarTurnoDTO) {
    // 1) Verify patient
    const paciente = await prisma.paciente.findUnique({
      where: { dni: data.dniPaciente }
    });

    if (!paciente) {
      return {
        success: false,
        requiresRegistration: true,
        message: 'Paciente no encontrado. Por favor registre al paciente nuevo (Caso de Uso C 002).'
      };
    }

    const duracionMin = this.getDuracion(data.especialidad);
    const fechaInicio = new Date(data.fechaHora);
    const fechaFin = new Date(fechaInicio.getTime() + duracionMin * 60000);

    // Calculate the start and end of the requested hour to check overbookings
    const inicioHora = new Date(fechaInicio);
    inicioHora.setMinutes(0, 0, 0);
    const finHora = new Date(inicioHora.getTime() + 60 * 60000);

    // Get all appointments in that hour
    const turnosEnHora = await prisma.reservaDeTurno.findMany({
      where: {
        fecha_hora: {
          gte: inicioHora,
          lt: finHora
        },
        estado: { not: 'CANCELADO' }
      },
      include: {
        detalles: true
      }
    });

    // Check overlaps exactly
    let haySuperposicion = false;
    let sobreturnosEnHora = 0;

    for (const turno of turnosEnHora) {
      if (turno.es_sobreturno) {
        sobreturnosEnHora++;
      }

      const tInicio = new Date(turno.fecha_hora);
      const tDuracion = turno.detalles?.duracion_min || 15;
      const tFin = new Date(tInicio.getTime() + tDuracion * 60000);

      // Overlap condition:
      if (fechaInicio < tFin && fechaFin > tInicio) {
        haySuperposicion = true;
      }
    }

    let esSobreturno = false;
    if (haySuperposicion) {
      // It's an overbooking. Check rule: Max 1 overbooking per hour
      if (sobreturnosEnHora >= 1) {
        return {
          success: false,
          requiresRegistration: false,
          message: 'Horario no disponible y ya se alcanzó el límite de 1 sobreturno por hora.'
        };
      } else {
        esSobreturno = true;
      }
    }

    // Create the reservation
    const reserva = await prisma.reservaDeTurno.create({
      data: {
        id_paciente: paciente.id_paciente,
        fecha_hora: fechaInicio,
        es_sobreturno: esSobreturno,
        estado: 'CONFIRMADO',
        detalles: {
          create: {
            especialidad: data.especialidad,
            duracion_min: duracionMin
          }
        }
      },
      include: { detalles: true }
    });

    return {
      success: true,
      reserva,
      message: esSobreturno ? 'Turno reservado como sobreturno con éxito.' : 'Turno reservado con éxito.'
    };
  }
}
