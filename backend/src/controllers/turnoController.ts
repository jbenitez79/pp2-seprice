import { Request, Response } from 'express';
import { TurnoService, ReservarTurnoDTO } from '../services/turnoService';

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
}
