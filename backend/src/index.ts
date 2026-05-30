import express from 'express';
import turnoRoutes from './routes/turnoRoutes';

const app = express();
app.use(express.json());

app.use('/api/turnos', turnoRoutes);

const PORT = process.env.PORT || 3000;

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

export default app;
