import { Request, Response } from 'express';
import { prisma } from '../config/db';

export class PacienteController {
  static async registrarPaciente(req: Request, res: Response): Promise<void> {
    try {
      const { nombre, apellido, dni, telefono, email, obra_social } = req.body;

      if (!nombre || !apellido || !dni) {
        res.status(400).json({ message: 'Nombre, apellido y DNI son obligatorios.' });
        return;
      }

      // Validar DNI único
      const existente = await prisma.paciente.findUnique({
        where: { dni }
      });

      if (existente) {
        res.status(409).json({ message: 'El paciente con este DNI ya se encuentra registrado.' });
        return;
      }

      const paciente = await prisma.paciente.create({
        data: {
          nombre,
          apellido,
          dni,
          telefono,
          email,
          obra_social
        }
      });

      res.status(201).json({
        message: 'Paciente registrado exitosamente.',
        paciente
      });
    } catch (error) {
      console.error('Error al registrar paciente:', error);
      res.status(500).json({ message: 'Error interno del servidor.' });
    }
  }

  static async obtenerPacientes(req: Request, res: Response): Promise<void> {
    try {
      const { search } = req.query;
      let filter = {};

      if (search && typeof search === 'string') {
        filter = {
          OR: [
            { dni: { contains: search } },
            { nombre: { contains: search } },
            { apellido: { contains: search } }
          ]
        };
      }

      const pacientes = await prisma.paciente.findMany({
        where: filter,
        orderBy: { apellido: 'asc' }
      });

      res.status(200).json(pacientes);
    } catch (error) {
      console.error('Error al obtener pacientes:', error);
      res.status(500).json({ message: 'Error interno del servidor al consultar pacientes.' });
    }
  }
}
