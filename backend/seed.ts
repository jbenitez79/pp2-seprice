import { prisma } from './src/config/db';
import bcrypt from 'bcrypt';

async function main() {
  console.log('Seeding initial users...');

  const passwordHash = await bcrypt.hash('secreto123', 10);

  // Crear Administrador
  const admin = await prisma.usuario.upsert({
    where: { email: 'admin@seprise.com' },
    update: {},
    create: {
      email: 'admin@seprise.com',
      password: passwordHash,
      rol: 'Administrador'
    }
  });
  console.log(`Admin creado: ${admin.email}`);

  // Crear Doctor
  const doctor = await prisma.usuario.upsert({
    where: { email: 'doctor@seprise.com' },
    update: {},
    create: {
      email: 'doctor@seprise.com',
      password: passwordHash,
      rol: 'Doctor'
    }
  });
  console.log(`Doctor creado: ${doctor.email}`);

  // Crear Consultorio Libre
  const consultorioExistente = await prisma.consultorio.findFirst({
    where: { nombre: 'Consultorio 1' }
  });

  if (!consultorioExistente) {
    const consultorio = await prisma.consultorio.create({
      data: {
        nombre: 'Consultorio 1',
        estado: 'Libre'
      }
    });
    console.log(`Consultorio creado: ${consultorio.nombre}`);
  } else {
    console.log(`Consultorio ya existe: ${consultorioExistente.nombre}`);
  }

  console.log('Seeding completo!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
