import { Router } from 'express';
import { RecepcionController } from '../controllers/recepcionController';
import { authenticateToken, requireRole } from '../middlewares/authMiddleware';

const router = Router();

// Protegemos las rutas para el rol 'Administrador'
router.get('/turnos/verificar/:dni', authenticateToken, requireRole(['Administrador']), RecepcionController.verificarTurno);
router.post('/pagos', authenticateToken, requireRole(['Administrador']), RecepcionController.registrarPago);

export default router;
