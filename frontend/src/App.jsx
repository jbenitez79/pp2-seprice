import React, { useState } from 'react';
import Login from './screens/Login';
import Dashboard from './screens/Dashboard';
import PatientDirectory from './screens/PatientDirectory';
import Agenda from './screens/Agenda';
import Reserve from './screens/Reserve';
import RegisterPatient from './screens/RegisterPatient';
import VerifyAppointment from './screens/VerifyAppointment';
import Billing from './screens/Billing';
import AssignOffice from './screens/AssignOffice';
import Settlement from './screens/Settlement';
import Layout from './components/Layout';

// Módulo Médico
import DoctorLayout from './components/DoctorLayout';
import DoctorDashboard from './screens/DoctorDashboard';
import ClinicalHistory from './screens/ClinicalHistory';
import Attendance from './screens/Attendance';

function App() {
  const [currentScreen, setCurrentScreen] = useState('login');

  if (currentScreen === 'login') {
    return <Login setCurrentScreen={setCurrentScreen} />;
  }

  // Rutas del Módulo Médico
  if (['doctor_dashboard', 'clinical_history', 'attendance'].includes(currentScreen)) {
    return (
      <DoctorLayout setCurrentScreen={setCurrentScreen}>
        {currentScreen === 'doctor_dashboard' && <DoctorDashboard setCurrentScreen={setCurrentScreen} />}
        {currentScreen === 'clinical_history' && <ClinicalHistory setCurrentScreen={setCurrentScreen} />}
        {currentScreen === 'attendance' && <Attendance setCurrentScreen={setCurrentScreen} />}
      </DoctorLayout>
    );
  }

  // Rutas del Administrador/Recepcionista
  return (
    <Layout setCurrentScreen={setCurrentScreen}>
      {currentScreen === 'dashboard' && <Dashboard setCurrentScreen={setCurrentScreen} />}
      {currentScreen === 'patient_directory' && <PatientDirectory setCurrentScreen={setCurrentScreen} />}
      {currentScreen === 'agenda' && <Agenda setCurrentScreen={setCurrentScreen} />}
      {currentScreen === 'reserve' && <Reserve setCurrentScreen={setCurrentScreen} />}
      {currentScreen === 'register' && <RegisterPatient setCurrentScreen={setCurrentScreen} />}
      {currentScreen === 'verify' && <VerifyAppointment setCurrentScreen={setCurrentScreen} />}
      {currentScreen === 'billing' && <Billing setCurrentScreen={setCurrentScreen} />}
      {currentScreen === 'assign' && <AssignOffice setCurrentScreen={setCurrentScreen} />}
      {currentScreen === 'settlement' && <Settlement setCurrentScreen={setCurrentScreen} />}
    </Layout>
  );
}

export default App;
