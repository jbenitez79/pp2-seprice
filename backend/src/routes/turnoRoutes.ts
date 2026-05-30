import { Router } from 'express';
import { TurnoController } from '../controllers/turnoController';

const router = Router();

router.post('/reservar', TurnoController.reservarTurno);

export default router;
