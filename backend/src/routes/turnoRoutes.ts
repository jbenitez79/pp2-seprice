import { Router } from 'express';
import { TurnoController } from '../controllers/turnoController';
import { authenticateToken, requireRole } from '../middlewares/authMiddleware';

const router = Router();

// Endpoint definido en el caso C 001, protegido para Administrador
// Nota: en el prompt de la tarea actual mencionan POST /api/turnos en lugar de /api/turnos/reservar, 
// por lo que agregamos la ruta base '/' para coincidir.
router.post('/', authenticateToken, requireRole(['Administrador']), TurnoController.reservarTurno);
router.post('/reservar', authenticateToken, requireRole(['Administrador']), TurnoController.reservarTurno);

router.get('/agenda/:fecha', authenticateToken, requireRole(['Administrador']), TurnoController.obtenerAgendaDia);

export default router;
