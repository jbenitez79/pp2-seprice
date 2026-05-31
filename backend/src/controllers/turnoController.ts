import { Request, Response } from 'express';
import { TurnoService, ReservarTurnoDTO } from '../services/turnoService';
import { prisma } from '../config/db';

export class TurnoController {
  static async reservarTurno(req: Request, res: Response): Promise<void> {
    try {
      const data: ReservarTurnoDTO = {
        dniPaciente: req.body.dniPaciente,
        especialidad: req.body.especialidad,
        fechaHora: new Date(req.body.fechaHora)
      };

      if (!data.dniPaciente || !data.especialidad || !req.body.fechaHora) {
        res.status(400).json({ success: false, message: 'Faltan datos requeridos (dniPaciente, especialidad, fechaHora)' });
        return;
      }

      const resultado = await TurnoService.reservarTurno(data);

      if (!resultado.success) {
        // Si requiere registro, podemos enviar un código 404 o 400.
        // En un flujo real esto desencadena una alerta en el frontend.
        res.status(400).json(resultado);
        return;
      }

      res.status(201).json(resultado);
    } catch (error: any) {
      console.error('Error en reservarTurno:', error);
      res.status(500).json({ success: false, message: 'Error interno del servidor' });
    }
  }

  static async obtenerAgendaDia(req: Request, res: Response): Promise<void> {
    try {
      const { fecha } = req.params;
      
      // La fecha se asume en formato YYYY-MM-DD
      const startOfDay = new Date(`${fecha}T00:00:00.000Z`);
      const endOfDay = new Date(`${fecha}T23:59:59.999Z`);

      const turnos = await prisma.reservaDeTurno.findMany({
        where: {
          fecha_hora: {
            gte: startOfDay,
            lte: endOfDay
          }
        },
        include: {
          paciente: true,
          detalles: true
        },
        orderBy: {
          fecha_hora: 'asc'
        }
      });

      // Mapeamos para enviar los datos con el formato deseado
      const agenda = turnos.map(turno => ({
        id: turno.id_reserva,
        hora: turno.fecha_hora.toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit', hour12: true, timeZone: 'UTC' }),
        fecha_hora: turno.fecha_hora,
        paciente: {
          nombre: turno.paciente.nombre,
          apellido: turno.paciente.apellido,
          dni: turno.paciente.dni
        },
        detalles: {
          especialidad: turno.detalles?.especialidad || 'No especificada',
          duracion: turno.detalles?.duracion_min || 0
        },
        estado: turno.estado,
        // Mocking modalidad presencial/telefonica y doctor asignado ya que no estan en el modelo
        modalidad: 'Presencial',
        profesional_asignado: 'Dr. López' 
      }));

      res.status(200).json(agenda);
    } catch (error) {
      console.error('Error al obtener agenda del día:', error);
      res.status(500).json({ message: 'Error interno del servidor al consultar agenda.' });
    }
  }
}
