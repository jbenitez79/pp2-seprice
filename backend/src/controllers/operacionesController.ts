import { Request, Response } from 'express';
import { prisma } from '../config/db';

export class OperacionesController {
  static async asignarConsultorio(req: Request, res: Response): Promise<void> {
    try {
      const { id_consultorio, id_medico } = req.body;

      if (!id_consultorio || !id_medico) {
        res.status(400).json({ message: 'id_consultorio e id_medico son obligatorios.' });
        return;
      }

      // Utilizamos una transacción para asegurar el cambio de estado (Simulación de "Row Lock" para SQLite)
      const resultado = await prisma.$transaction(async (tx) => {
        const consultorio = await tx.consultorio.findUnique({
          where: { id: id_consultorio }
        });

        if (!consultorio) {
          throw new Error('CONSULTORIO_NO_ENCONTRADO');
        }

        if (consultorio.estado !== 'Libre') {
          throw new Error('CONSULTORIO_OCUPADO');
        }

        // Si está libre, lo marcamos como ocupado y asignamos al médico
        const actualizado = await tx.consultorio.update({
          where: { id: id_consultorio },
          data: {
            estado: 'Ocupado',
            id_medico: id_medico
          }
        });

        return actualizado;
      });

      res.status(200).json({
        message: 'Consultorio asignado exitosamente.',
        consultorio: resultado
      });
    } catch (error: any) {
      if (error.message === 'CONSULTORIO_NO_ENCONTRADO') {
        res.status(404).json({ message: 'Consultorio no encontrado.' });
      } else if (error.message === 'CONSULTORIO_OCUPADO') {
        res.status(409).json({ message: 'El consultorio ya se encuentra Ocupado.' });
      } else {
        console.error('Error al asignar consultorio:', error);
        res.status(500).json({ message: 'Error interno del servidor.' });
      }
    }
  }

  static async generarLiquidaciones(req: Request, res: Response): Promise<void> {
    try {
      const { id_medico, fechaInicio, fechaFin } = req.body;

      if (!id_medico || !fechaInicio || !fechaFin) {
        res.status(400).json({ message: 'id_medico, fechaInicio y fechaFin son requeridos.' });
        return;
      }

      const inicio = new Date(fechaInicio);
      const fin = new Date(fechaFin);

      // Buscar las atenciones del médico con estado_asistencia = 'Atendido'
      const atenciones = await prisma.atencion.findMany({
        where: {
          estado_asistencia: 'Atendido',
          reserva: {
            fecha_hora: {
              gte: inicio,
              lte: fin
            }
          }
        },
        include: {
          reserva: {
            include: { factura: true }
          }
        }
      });

      // Sumar honorarios (Suponiendo que el monto de la factura es el honorario, o una parte de este)
      let honorariosTotales = 0;
      atenciones.forEach(atencion => {
        if (atencion.reserva.factura) {
          honorariosTotales += atencion.reserva.factura.monto_total;
        }
      });

      res.status(200).json({
        message: 'Liquidación generada con éxito.',
        id_medico,
        fechaInicio,
        fechaFin,
        totalAtenciones: atenciones.length,
        honorariosTotales
      });
    } catch (error) {
      console.error('Error al generar liquidaciones:', error);
      res.status(500).json({ message: 'Error interno del servidor.' });
    }
  }
}
