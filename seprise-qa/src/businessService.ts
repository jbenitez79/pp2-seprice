export function validateAppointmentDuration(specialty: string, durationMinutes: number): boolean {
  if (specialty === 'Consulta general' && durationMinutes < 15) {
    throw new Error('La duración mínima para Consulta general es de 15 minutos');
  }
  if (specialty === 'Fisio-kinesiología' && durationMinutes < 25) {
    throw new Error('La duración mínima para Fisio-kinesiología es de 25 minutos');
  }
  if (specialty === 'Salud mental' && durationMinutes < 30) {
    throw new Error('La duración mínima para Salud mental es de 30 minutos');
  }
  return true;
}

export async function validateOverbookingLimit(doctorId: number, dateHour: string, getOverbookingsCount: (doctorId: number, dateHour: string) => Promise<number>): Promise<boolean> {
  const count = await getOverbookingsCount(doctorId, dateHour);
  if (count >= 1) {
    throw new Error('Se alcanzó el límite máximo de 1 sobreturno por hora para este profesional.');
  }
  return true;
}

export async function bookAppointment(dni: string, date: Date, doctorId: number, findPatientByDni: (dni: string) => Promise<any>): Promise<any> {
  const patient = await findPatientByDni(dni);
  if (!patient) {
    throw new Error('Paciente no encontrado. Debe pasar por el Caso de Uso C 002 (Registrar paciente) antes de guardar el turno.');
  }
  return { status: 'RESERVADO', patientId: patient.id, doctorId, date };
}

export function calculateProfessionalFees(appointments: {id: number, status: string, fee: number}[]): number {
  return appointments
    .filter(app => app.status === 'atendido')
    .reduce((total, app) => total + app.fee, 0);
}

export function getMedicalRecord(req: any): any {
  if (req.user?.role !== 'Doctor') {
    throw new Error('403 Forbidden: Acceso denegado. Solo los Doctores pueden revisar historias clínicas.');
  }
  return { status: 200, data: { patientId: req.params.patientId, notes: 'Historial médico...' } };
}
