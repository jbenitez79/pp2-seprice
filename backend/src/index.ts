import express from 'express';
import cors from 'cors';
import authRoutes from './routes/authRoutes';
import pacienteRoutes from './routes/pacienteRoutes';
import turnoRoutes from './routes/turnoRoutes';
import recepcionRoutes from './routes/recepcionRoutes';
import medicoRoutes from './routes/medicoRoutes';
import operacionesRoutes from './routes/operacionesRoutes';

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/pacientes', pacienteRoutes);
app.use('/api/turnos', turnoRoutes);
app.use('/api', recepcionRoutes); // /api/turnos/verificar/:dni y /api/pagos
app.use('/api', medicoRoutes); // /api/historias-clinicas, /api/atenciones, /api/turnos/:id/asistencia
app.use('/api', operacionesRoutes); // /api/consultorios/asignar, /api/liquidaciones/generar

const PORT = process.env.PORT || 3000;

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

export default app;
