import { Request, Response } from 'express';
import { prisma } from '../config/db';

export class RecepcionController {
  static async verificarTurno(req: Request, res: Response): Promise<void> {
    try {
      const dni = req.params.dni as string;

      const paciente = await prisma.paciente.findUnique({
        where: { dni }
      });

      if (!paciente) {
        res.status(404).json({ message: 'Paciente no encontrado.' });
        return;
      }

      // Buscamos el turno vigente (hoy y PENDIENTE)
      const hoy = new Date();
      hoy.setHours(0, 0, 0, 0);
      const manana = new Date(hoy);
      manana.setDate(manana.getDate() + 1);

      const turno = await prisma.reservaDeTurno.findFirst({
        where: {
          id_paciente: paciente.id_paciente,
          estado: 'PENDIENTE',
          fecha_hora: {
            gte: hoy,
            lt: manana
          }
        },
        include: { detalles: true }
      });

      if (!turno) {
        res.status(404).json({ message: 'No se encontraron turnos vigentes para el día de hoy.' });
        return;
      }

      res.status(200).json({ turno });
    } catch (error) {
      console.error('Error al verificar turno:', error);
      res.status(500).json({ message: 'Error interno del servidor.' });
    }
  }

  static async registrarPago(req: Request, res: Response): Promise<void> {
    try {
      const { id_reserva, tipo, monto_total } = req.body;

      if (!id_reserva || !tipo || monto_total === undefined) {
        res.status(400).json({ message: 'id_reserva, tipo y monto_total son obligatorios.' });
        return;
      }

      const reserva = await prisma.reservaDeTurno.findUnique({
        where: { id_reserva }
      });

      if (!reserva) {
        res.status(404).json({ message: 'Reserva no encontrada.' });
        return;
      }

      if (reserva.estado !== 'PENDIENTE') {
        res.status(400).json({ message: 'El turno no se encuentra en estado PENDIENTE.' });
        return;
      }

      // Calcular copago: Si es Obra Social, asumimos copago (ej. 20%). Si es Particular, 0.
      let copago = 0;
      if (tipo === 'OBRA_SOCIAL') {
        copago = monto_total * 0.20; // 20% de copago como ejemplo de regla de negocio
      }

      // Guardar factura y actualizar estado de turno usando transacción
      const [factura, turnoAcreditado] = await prisma.$transaction([
        prisma.factura.create({
          data: {
            id_reserva,
            tipo,
            monto_total,
            copago
          }
        }),
        prisma.reservaDeTurno.update({
          where: { id_reserva },
          data: { estado: 'ACREDITADO' }
        })
      ]);

      res.status(201).json({
        message: 'Pago registrado y turno acreditado con éxito.',
        factura,
        turno: turnoAcreditado
      });
    } catch (error) {
      console.error('Error al registrar pago:', error);
      res.status(500).json({ message: 'Error interno del servidor.' });
    }
  }
}
