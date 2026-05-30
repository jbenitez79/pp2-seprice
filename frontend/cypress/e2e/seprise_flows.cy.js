describe('Clínica SePrise - Flujos de Interfaz E2E', () => {

  beforeEach(() => {
    // Interceptar llamadas al backend simulando un entorno de staging
    cy.intercept('POST', '**/api/login').as('loginReq');
  });

  describe('Flujos de Pantalla 01 (Login) y Enrutamiento por Rol', () => {
    it('Debe renderizar formulario, loguear como admin y redirigir a Pantalla 02', () => {
      cy.visit('/login');
      
      // Validar presencia de formulario
      cy.get('form').should('exist');
      cy.get('input[name="usuario"]').should('be.visible').type('admin_user');
      cy.get('input[name="contrasena"]').should('be.visible').type('Admin123');
      
      cy.get('button').contains('Iniciar Sesión').click();
      
      // Validar redirección a Pantalla 02
      cy.url().should('include', '/panel-administrativo');
      cy.get('h1').contains('Panel Principal Administrativo').should('be.visible');
    });

    it('Debe loguear como médico y redirigir a Pantalla 10', () => {
      cy.visit('/login');
      
      cy.get('input[name="usuario"]').type('doctor_juan');
      cy.get('input[name="contrasena"]').type('Medico123');
      
      cy.get('button').contains('Iniciar Sesión').click();
      
      // Validar redirección a Pantalla 10
      cy.url().should('include', '/panel-medico');
      cy.get('h1').contains('Panel Principal Médico').should('be.visible');
    });
  });

  describe('Pantalla 03 (Reservar Turno)', () => {
    it('Debe contener todos los inputs, menús, calendario y botones', () => {
      cy.visit('/reservar-turno');
      
      // Inputs de datos personales
      cy.get('input[name="nombre"]').should('exist').and('be.visible');
      cy.get('input[name="apellido"]').should('exist').and('be.visible');
      cy.get('input[name="dni"]').should('exist').and('be.visible');
      
      // Menús desplegables
      cy.get('select[name="tipo_consulta"]').should('exist').and('be.visible');
      cy.get('select[name="medio_origen"]').should('exist').and('be.visible');
      
      // Calendario interactivo (validación por contenedor genérico o clase)
      cy.get('.react-calendar, [data-testid="calendar-widget"]').should('exist');
      
      // Botones de acción
      cy.get('button').contains('Reservar Turno').should('exist');
      cy.get('button').contains('Cancelar y volver').should('exist');
    });
  });

  describe('Flujo de Pantalla 05 (Verificar) a Pantalla 06 (Pago)', () => {
    it('Debe buscar DNI, habilitar pago, enrutar a pantalla de pago y calcular saldo', () => {
      cy.visit('/verificar-turno');
      
      // Pantalla 05: Buscar DNI
      cy.get('input[name="dni"]').type('12345678');
      cy.get('button').contains('Buscar').click();
      
      // Validar botón Ir a pagar tras simular carga exitosa
      cy.get('button').contains('Ir a pagar').should('be.visible').click();
      
      // Pantalla 06: Redirección y opciones
      cy.url().should('include', '/pago');
      
      // Opciones de método
      cy.get('input[type="radio"][value="Obra Social"]').should('exist');
      cy.get('input[type="radio"][value="Particular"]').should('exist');
      
      // Seleccionar Particular para validar cálculo de saldo visual
      cy.get('input[type="radio"][value="Particular"]').check();
      
      // El saldo debe ser recalculado y visible
      cy.get('.saldo-a-pagar, [data-testid="saldo"]').should('not.be.empty').and('contain.text', '$');
      
      // Botón de confirmar
      cy.get('button').contains('Registrar Pago').should('exist');
    });
  });

  describe('Pantalla 07 (Asignar Consultorio)', () => {
    it('Debe cambiar visualmente el estado del consultorio a Ocupado / Asignado', () => {
      cy.visit('/asignar-consultorio');
      
      // Verificar mapa visual inicial
      cy.get('.mapa-consultorios').should('be.visible');
      
      // Localizar un consultorio disponible (ej. Consultorio 1)
      cy.get('[data-consultorio-id="1"]').as('consultorio1');
      cy.get('@consultorio1').should('contain.text', 'Disponible');
      
      // Seleccionar médico y hacer click en Asignar
      cy.get('select[name="medico"]').select('Dr. Juan Perez');
      cy.get('@consultorio1').click();
      cy.get('button').contains('Asignar').click();
      
      // Validar cambio visual y textual
      cy.get('@consultorio1')
        .should('contain.text', 'Ocupado / Asignado')
        .and('have.css', 'background-color') // Suponemos que un consultorio ocupado cambia su color CSS
        .should('not.equal', 'rgba(0, 0, 0, 0)'); 
    });
  });

  describe('Pantalla 10 (Panel Médico)', () => {
    it('Debe renderizar panel lateral derecho de sala de espera con botón de llamar', () => {
      // Simular estar autenticado como médico
      cy.visit('/panel-medico');
      
      // Validar panel lateral derecho
      cy.get('aside.right-sidebar').as('salaEspera');
      cy.get('@salaEspera').should('be.visible').and('contain.text', 'Pacientes en Sala de Espera');
      
      // Validar presencia de pacientes en espera
      cy.get('.paciente-card').should('have.length.greaterThan', 0);
      
      // Validar botón por cada tarjeta de paciente
      cy.get('.paciente-card').first().within(() => {
        cy.get('button').contains('Confirmar Llamado').should('be.visible');
      });
    });
  });

});
