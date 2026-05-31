import { Router } from 'express';
import { MedicoController } from '../controllers/medicoController';
import { authenticateToken, requireRole } from '../middlewares/authMiddleware';

const router = Router();

// Protegemos las rutas para el rol 'Doctor'
router.get('/historias-clinicas/:dni', authenticateToken, requireRole(['Doctor']), MedicoController.obtenerHistoriaClinica);
router.post('/atenciones', authenticateToken, requireRole(['Doctor']), MedicoController.registrarAtencion);
router.put('/turnos/:id/asistencia', authenticateToken, requireRole(['Doctor']), MedicoController.actualizarAsistencia);

export default router;
