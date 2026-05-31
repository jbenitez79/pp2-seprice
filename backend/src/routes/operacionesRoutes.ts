import { Router } from 'express';
import { OperacionesController } from '../controllers/operacionesController';
import { authenticateToken, requireRole } from '../middlewares/authMiddleware';

const router = Router();

// Protegemos las rutas para el rol 'Administrador'
router.put('/consultorios/asignar', authenticateToken, requireRole(['Administrador']), OperacionesController.asignarConsultorio);
router.post('/liquidaciones/generar', authenticateToken, requireRole(['Administrador']), OperacionesController.generarLiquidaciones);

export default router;
