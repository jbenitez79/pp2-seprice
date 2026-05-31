import { Request, Response } from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { prisma } from '../config/db';

const JWT_SECRET = process.env.JWT_SECRET || 'secreto_super_seguro';

export class AuthController {
  static async login(req: Request, res: Response): Promise<void> {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        res.status(400).json({ message: 'Email y contraseña son requeridos.' });
        return;
      }

      const usuario = await prisma.usuario.findUnique({
        where: { email }
      });

      if (!usuario) {
        res.status(401).json({ message: 'Credenciales inválidas.' });
        return;
      }

      const isPasswordValid = await bcrypt.compare(password, usuario.password);

      if (!isPasswordValid) {
        res.status(401).json({ message: 'Credenciales inválidas.' });
        return;
      }

      const payload = {
        id: usuario.id,
        email: usuario.email,
        rol: usuario.rol
      };

      const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '8h' });

      res.status(200).json({ token, user: payload });
    } catch (error) {
      console.error('Error en login:', error);
      res.status(500).json({ message: 'Error interno del servidor. Por favor, intente de nuevo más tarde.' });
    }
  }
}
