import { prisma } from './src/config/db';
import { TurnoService } from './src/services/turnoService';

async function main() {
  // Limpiar DB
  await prisma.detalleDeReserva.deleteMany();
  await prisma.reservaDeTurno.deleteMany();
  await prisma.paciente.deleteMany();

  // Crear paciente de prueba
  const paciente = await prisma.paciente.create({
    data: {
      dni: '12345678',
      nombre: 'Juan',
      apellido: 'Perez'
    }
  });
  console.log('Paciente creado:', paciente.dni);

  // Escenario 1: DNI no existe
  console.log('--- Escenario 1: Paciente no registrado ---');
  const res1 = await TurnoService.reservarTurno({
    dniPaciente: '00000000',
    especialidad: 'GENERAL',
    fechaHora: new Date('2026-06-01T10:00:00.000Z')
  });
  console.log(res1);

  // Escenario 2: Reserva normal (Turno libre)
  console.log('--- Escenario 2: Horario libre (15 min) ---');
  const res2 = await TurnoService.reservarTurno({
    dniPaciente: '12345678',
    especialidad: 'GENERAL',
    fechaHora: new Date('2026-06-01T10:00:00.000Z')
  });
  console.log(res2);

  // Escenario 3: Sobreturno (misma hora, se solapa con el turno de las 10:00)
  // Las 10:00 a 10:15 está ocupado por Juan Pérez.
  console.log('--- Escenario 3: Horario ocupado -> Sobreturno ---');
  const res3 = await TurnoService.reservarTurno({
    dniPaciente: '12345678',
    especialidad: 'FISIO_KINESIOLOGIA',
    fechaHora: new Date('2026-06-01T10:05:00.000Z')
  });
  console.log(res3);

  // Escenario 4: Límite de sobreturno
  // Ya hay 1 turno normal y 1 sobreturno en la hora 10:00.
  // Intentamos otro turno que se solape con alguno de ellos
  console.log('--- Escenario 4: Límite de sobreturno alcanzado ---');
  const res4 = await TurnoService.reservarTurno({
    dniPaciente: '12345678',
    especialidad: 'SALUD_MENTAL',
    fechaHora: new Date('2026-06-01T10:10:00.000Z')
  });
  console.log(res4);
}

main()
  .catch(e => console.error(e))
  .finally(() => prisma.$disconnect());
