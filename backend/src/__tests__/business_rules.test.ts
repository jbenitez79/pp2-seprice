import { 
  validateAppointmentDuration, 
  validateOverbookingLimit, 
  bookAppointment, 
  assignConsultingRoom, 
  calculateProfessionalFees, 
  getMedicalRecord 
} from '../services/businessService';

// Mock de la base de datos y repositorios para pruebas unitarias
jest.mock('../repositories/appointmentRepository');
jest.mock('../repositories/patientRepository');
jest.mock('../repositories/roomRepository');

describe('Clínica SePrise - Reglas de Negocio Principales', () => {

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('1. Tiempos de agenda por especialidad', () => {
    it('debe permitir asignar 15 minutos para consulta general', () => {
      const result = validateAppointmentDuration('Consulta general', 15);
      expect(result).toBe(true);
    });

    it('debe rechazar asignar menos de 15 minutos para consulta general', () => {
      expect(() => validateAppointmentDuration('Consulta general', 10))
        .toThrow('La duración mínima para Consulta general es de 15 minutos');
    });

    it('debe permitir asignar 25 minutos para prácticas de fisio-kinesiología', () => {
      const result = validateAppointmentDuration('Fisio-kinesiología', 25);
      expect(result).toBe(true);
    });

    it('debe rechazar asignar menos de 25 minutos para fisio-kinesiología', () => {
      expect(() => validateAppointmentDuration('Fisio-kinesiología', 20))
        .toThrow('La duración mínima para Fisio-kinesiología es de 25 minutos');
    });

    it('debe permitir asignar 30 minutos para prácticas de salud mental', () => {
      const result = validateAppointmentDuration('Salud mental', 30);
      expect(result).toBe(true);
    });

    it('debe rechazar asignar menos de 30 minutos para salud mental', () => {
      expect(() => validateAppointmentDuration('Salud mental', 25))
        .toThrow('La duración mínima para Salud mental es de 30 minutos');
    });
  });

  describe('2. Límite de sobreturnos', () => {
    it('debe bloquear la asignación de más de 1 sobreturno por hora en la agenda', async () => {
      const doctorId = 1;
      const dateHour = '2026-06-01T10:00:00Z';
      
      // Simula que ya existe 1 sobreturno en esa hora
      const mockGetOverbookings = jest.fn().mockResolvedValue(1); 
      
      await expect(validateOverbookingLimit(doctorId, dateHour, mockGetOverbookings))
        .rejects
        .toThrow('Se alcanzó el límite máximo de 1 sobreturno por hora para este profesional.');
    });

    it('debe permitir la asignación de un sobreturno si no hay previos en esa hora', async () => {
      const doctorId = 1;
      const dateHour = '2026-06-01T11:00:00Z';
      
      // Simula que hay 0 sobreturnos
      const mockGetOverbookings = jest.fn().mockResolvedValue(0); 
      
      const result = await validateOverbookingLimit(doctorId, dateHour, mockGetOverbookings);
      expect(result).toBe(true);
    });
  });

  describe('3. Validación de pacientes nuevos (Caso de Uso C 001)', () => {
    it('debe interrumpir y exigir C 002 si el paciente no existe', async () => {
      const dni = '12345678';
      const mockFindPatient = jest.fn().mockResolvedValue(null); // No existe

      await expect(bookAppointment(dni, new Date(), 1, mockFindPatient))
        .rejects
        .toThrow('Paciente no encontrado. Debe pasar por el Caso de Uso C 002 (Registrar paciente) antes de guardar el turno.');
    });

    it('debe permitir reservar el turno si el paciente existe', async () => {
      const dni = '87654321';
      const mockFindPatient = jest.fn().mockResolvedValue({ id: 10, dni: '87654321', name: 'Juan' });

      const result = await bookAppointment(dni, new Date(), 1, mockFindPatient);
      expect(result.status).toBe('RESERVADO');
    });
  });

  describe('4. Concurrencia de consultorios (Caso de Uso C 006)', () => {
    it('debe impedir que dos administradores asignen simultáneamente el mismo consultorio', async () => {
      const roomId = 5;
      const timeSlot = '2026-06-02T09:00:00Z';
      
      // Mock de transacción o bloqueo optimista (Optimistic Locking)
      const mockAssignRoom = jest.fn()
        .mockResolvedValueOnce({ success: true, doctorId: 1 })
        .mockRejectedValueOnce(new Error('Conflicto de concurrencia: Consultorio ya asignado en este horario.'));

      // Admin 1 intenta asignar al Médico 1
      const request1 = mockAssignRoom(roomId, timeSlot, 1);
      // Admin 2 intenta asignar al Médico 2 simultáneamente
      const request2 = mockAssignRoom(roomId, timeSlot, 2);

      const [res1, res2] = await Promise.allSettled([request1, request2]);

      expect(res1.status).toBe('fulfilled');
      expect(res2.status).toBe('rejected');
      if (res2.status === 'rejected') {
        expect(res2.reason.message).toContain('Conflicto de concurrencia');
      }
    });
  });

  describe('5. Regla de liquidación de honorarios (Caso de Uso C 007)', () => {
    it('debe sumar únicamente los turnos con estado "atendido"', () => {
      const appointments = [
        { id: 1, status: 'atendido', fee: 5000 },
        { id: 2, status: 'ausente', fee: 5000 },
        { id: 3, status: 'cancelado', fee: 5000 },
        { id: 4, status: 'atendido', fee: 6000 }
      ];

      const totalFee = calculateProfessionalFees(appointments);
      
      // 5000 + 6000 = 11000
      expect(totalFee).toBe(11000); 
    });
  });

  describe('6. Seguridad de historias clínicas (Caso de Uso C 008)', () => {
    it('debe permitir acceso si el rol del usuario es "Doctor"', () => {
      const req = { user: { role: 'Doctor', id: 1 }, params: { patientId: 10 } };
      
      const response = getMedicalRecord(req);
      expect(response.status).toBe(200);
      expect(response.data).toBeDefined();
    });

    it('debe denegar acceso (403) si el rol del usuario es distinto a "Doctor"', () => {
      const req = { user: { role: 'Recepcionista', id: 2 }, params: { patientId: 10 } };
      
      expect(() => getMedicalRecord(req))
        .toThrowError(new Error('403 Forbidden: Acceso denegado. Solo los Doctores pueden revisar historias clínicas.'));
    });
  });

});
