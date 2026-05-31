import { Router } from 'express';
import { PacienteController } from '../controllers/pacienteController';
import { authenticateToken, requireRole } from '../middlewares/authMiddleware';

const router = Router();

// Protegemos la ruta para que solo un Administrador pueda registrar pacientes
router.post('/', authenticateToken, requireRole(['Administrador']), PacienteController.registrarPaciente);
router.get('/', authenticateToken, requireRole(['Administrador']), PacienteController.obtenerPacientes);

export default router;
