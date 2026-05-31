# Documentación Técnica y Casos de Uso (Clínica SePrise)

Este documento detalla la arquitectura, el modelo de datos y los principales casos de uso implementados en el sistema de Clínica SePrise, explicando cómo las reglas de negocio fueron trasladadas al código fuente (Backend).

---

## 🏗 Arquitectura General del Sistema

El sistema sigue una arquitectura moderna orientada a servicios, donde cada capa tiene responsabilidades únicas, separando la interfaz de usuario de la persistencia y la lógica de negocio.

```mermaid
graph TD
    Client[Navegador del Usuario] -->|HTTP / React| Frontend[Frontend - Nginx/Vite]
    Frontend -->|REST API - JSON| API[Backend - Node.js/Express]
    API -->|Prisma Client| DB[(PostgreSQL)]
    
    subgraph Docker Network [seprise-network]
        Frontend
        API
        DB
    end
```

---

## 🗄 Modelo de Entidad-Relación (DER)

A continuación, se representa el esquema relacional simplificado de la base de datos PostgreSQL, gestionado íntegramente por Prisma ORM.

```mermaid
erDiagram
    PACIENTE ||--o{ RESERVA_DE_TURNO : "tiene"
    PACIENTE ||--o{ ATENCION : "recibe"
    RESERVA_DE_TURNO ||--o| DETALLE_DE_RESERVA : "posee"
    RESERVA_DE_TURNO ||--o| FACTURA : "genera"
    RESERVA_DE_TURNO ||--o| ATENCION : "deriva en"
    
    PACIENTE {
        Int id_paciente PK
        String dni UK
        String nombre
        String apellido
    }
    
    RESERVA_DE_TURNO {
        Int id_reserva PK
        DateTime fecha_hora
        String estado
    }
    
    FACTURA {
        Int id_factura PK
        Float monto_total
        Float copago
    }
    
    ATENCION {
        Int id_atencion PK
        String diagnostico
        String tratamiento
    }
    
    CONSULTORIO {
        Int id PK
        String nombre
        String estado
    }
```

---

## ⚙️ Casos de Uso y Flujos de Negocio

### 1. Reserva de Turnos (Booking)
**Responsables:** `TurnoController` y `TurnoService`

Permite a un operador agendar un turno para un paciente, aplicando restricciones de disponibilidad.
- **Validación de Identidad:** El sistema exige el DNI del paciente. Si el paciente no existe, la API aborta la operación solicitando su empadronamiento previo.
- **Asignación de Duración:** Dependiendo de la especialidad (ej. `SALUD_MENTAL`, `FISIO_KINESIOLOGIA`), el servicio asigna automáticamente una duración estándar a la consulta.
- **Control de Sobreturnos:** Se verifica la franja horaria para evitar sobrepasar el límite de sobreturnos permitidos por hora.

### 2. Flujo Principal de Clínica: Llegada a Recepción y Atención
**Responsables:** `RecepcionController` y `MedicoController`

Este diagrama ilustra el flujo transaccional desde que el paciente cruza la puerta hasta que se retira atendido:

```mermaid
sequenceDiagram
    actor P as Paciente
    participant R as Recepcionista
    participant API as Backend (API)
    participant DB as PostgreSQL
    participant M as Médico

    P->>R: Llega a la clínica (da su DNI)
    R->>API: GET /api/recepcion/verificar/:dni
    API->>DB: Busca turno PENDIENTE para HOY
    DB-->>API: Devuelve Turno
    API-->>R: Muestra detalles del turno
    
    R->>P: Cobra la consulta (Particular/Obra Social)
    P->>R: Realiza el pago
    R->>API: POST /api/recepcion/pago (Transacción)
    API->>DB: Crea Factura + Actualiza Estado a 'ACREDITADO'
    DB-->>API: OK
    API-->>R: Ticket generado
    
    P->>M: Ingresa al consultorio
    M->>API: GET /api/medico/historia-clinica/:dni
    API->>DB: Extrae Atenciones anteriores
    DB-->>API: Historial completo
    API-->>M: Muestra historial en pantalla
    
    M->>P: Revisa al paciente
    M->>API: POST /api/medico/atencion
    API->>DB: Guarda Diagnóstico y Tratamiento
    DB-->>API: OK
```

### 3. Gestión de Pacientes
**Responsable:** `PacienteController`
- **Registro Seguro:** Exige Nombre, Apellido y DNI, garantizando unicidad en la base de datos (clave única) para evitar expedientes médicos duplicados.
- **Búsqueda Avanzada:** Endpoint optimizado para buscar pacientes mediante coincidencias parciales por DNI, Nombre o Apellido usando cláusulas lógicas `OR` en Prisma.

### 4. Recepción, Verificación y Facturación
**Responsable:** `RecepcionController`
- **Cálculo de Liquidación:** Al registrar el pago, se evalúa de forma dinámica si el paciente asiste de forma `PARTICULAR` (abona 100%) o por `OBRA_SOCIAL` (calculando el copago según reglas de negocio).
- **Transaccionalidad (ACID):** Se utiliza `prisma.$transaction` para garantizar que la creación de la `Factura` y el cambio de estado del turno a `ACREDITADO` ocurran simultáneamente. Si falla la creación de la factura, el turno no cambia de estado.

### 5. Operaciones y Asignación de Consultorios
**Responsable:** `OperacionesController`
- **Prevención de Colisiones Físicas:** Al asignar un consultorio a un médico, el sistema bloquea transacciones concurrentes verificando el estado actual (`Libre` u `Ocupado`), evitando que dos doctores sean enviados a la misma sala física en simultáneo.

### 6. Autenticación y Seguridad Integral
**Responsable:** `AuthController`
- **Hasheo de Contraseñas:** Se emplea `bcrypt` con un *salt* factor de 10 para almacenar las contraseñas de forma unidireccional y segura.
- **Autenticación Stateless (JWT):** Al hacer login, el sistema emite un token JWT que el Frontend almacena y adjunta en el header `Authorization: Bearer <token>` de las peticiones subsiguientes.
- **Control de Roles:** El token encripta el rol del usuario (`Administrador` o `Doctor`), que permite al backend autorizar o denegar operaciones sensibles según quién lo solicite.
