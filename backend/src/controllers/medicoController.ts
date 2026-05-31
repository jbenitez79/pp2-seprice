import { Request, Response } from 'express';
import { prisma } from '../config/db';

export class MedicoController {
  static async obtenerHistoriaClinica(req: Request, res: Response): Promise<void> {
    try {
      const dni = req.params.dni as string;

      const paciente = await prisma.paciente.findUnique({
        where: { dni },
        include: {
          atenciones: {
            include: {
              reserva: {
                include: { detalles: true }
              }
            },
            orderBy: { id_atencion: 'desc' }
          }
        }
      });

      if (!paciente) {
        res.status(404).json({ message: 'Paciente no encontrado.' });
        return;
      }

      res.status(200).json({ paciente });
    } catch (error) {
      console.error('Error al obtener historia clínica:', error);
      res.status(500).json({ message: 'Error interno del servidor.' });
    }
  }

  static async registrarAtencion(req: Request, res: Response): Promise<void> {
    try {
      const { id_reserva, id_paciente, motivo_consulta, examen_fisico, diagnostico, tratamiento } = req.body;

      if (!id_reserva || !id_paciente || !motivo_consulta || !diagnostico) {
        res.status(400).json({ message: 'Faltan datos obligatorios para registrar la atención.' });
        return;
      }

      const reserva = await prisma.reservaDeTurno.findUnique({
        where: { id_reserva }
      });

      if (!reserva) {
        res.status(404).json({ message: 'Turno no encontrado.' });
        return;
      }

      // Crear la atención
      const atencion = await prisma.atencion.create({
        data: {
          id_reserva,
          id_paciente,
          motivo_consulta,
          examen_fisico,
          diagnostico,
          tratamiento,
          estado_asistencia: 'Atendido' // Por defecto lo marcamos atendido al llenar la HC
        }
      });

      res.status(201).json({
        message: 'Atención registrada exitosamente.',
        atencion
      });
    } catch (error) {
      console.error('Error al registrar atención:', error);
      res.status(500).json({ message: 'Error interno del servidor.' });
    }
  }

  static async actualizarAsistencia(req: Request, res: Response): Promise<void> {
    try {
      const id_reserva = parseInt(req.params.id as string);
      const { estado_asistencia } = req.body; // 'Atendido' o 'Ausente'

      if (!estado_asistencia || !['Atendido', 'Ausente'].includes(estado_asistencia)) {
        res.status(400).json({ message: 'estado_asistencia es inválido o no fue provisto. Debe ser Atendido o Ausente.' });
        return;
      }

      const atencion = await prisma.atencion.findUnique({
        where: { id_reserva }
      });

      if (!atencion) {
        res.status(404).json({ message: 'Registro de atención no encontrado para este turno. Debe registrar la atención primero (o el paciente no llegó).' });
        return;
      }

      const atencionActualizada = await prisma.atencion.update({
        where: { id_reserva },
        data: { estado_asistencia }
      });

      res.status(200).json({
        message: 'Estado de asistencia actualizado con éxito.',
        atencion: atencionActualizada
      });
    } catch (error) {
      console.error('Error al actualizar asistencia:', error);
      res.status(500).json({ message: 'Error interno del servidor.' });
    }
  }
}
