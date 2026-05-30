-- Entidad: PACIENTE
CREATE TABLE IF NOT EXISTS PACIENTE (
    Nro_de_paciente SERIAL PRIMARY KEY,
    Nombre VARCHAR(100) NOT NULL,
    Apellido VARCHAR(100) NOT NULL,
    DNI VARCHAR(20) UNIQUE NOT NULL,
    Teléfono VARCHAR(50),
    Historia_clinica TEXT
);

-- Entidad: RESERVA_DE_TURNO
CREATE TABLE IF NOT EXISTS RESERVA_DE_TURNO (
    Nro_de_reserva SERIAL PRIMARY KEY,
    Fecha DATE NOT NULL,
    Día VARCHAR(20) NOT NULL,
    Hora TIME NOT NULL,
    Especialidad VARCHAR(100) NOT NULL,
    Nro_de_paciente INT NOT NULL,
    CONSTRAINT FK_Paciente_Reserva FOREIGN KEY (Nro_de_paciente) 
        REFERENCES PACIENTE(Nro_de_paciente) ON DELETE CASCADE
);

-- Entidad: ATENCIÓN
CREATE TABLE IF NOT EXISTS ATENCION (
    Id_atencion SERIAL PRIMARY KEY,
    Nro_de_reserva INT NOT NULL,
    Diagnostico TEXT,
    Tratamiento TEXT,
    CONSTRAINT FK_Reserva_Atencion FOREIGN KEY (Nro_de_reserva)
        REFERENCES RESERVA_DE_TURNO(Nro_de_reserva) ON DELETE CASCADE
);

-- Entidad: ASISTENCIA_MÉDICA
CREATE TABLE IF NOT EXISTS ASISTENCIA_MEDICA (
    Id_asistencia SERIAL PRIMARY KEY,
    Nro_de_reserva INT NOT NULL,
    Asistio BOOLEAN DEFAULT FALSE,
    Observaciones TEXT,
    CONSTRAINT FK_Reserva_Asistencia FOREIGN KEY (Nro_de_reserva)
        REFERENCES RESERVA_DE_TURNO(Nro_de_reserva) ON DELETE CASCADE
);

-- Entidad: FACTURA
CREATE TABLE IF NOT EXISTS FACTURA (
    Id_factura SERIAL PRIMARY KEY,
    Nro_de_reserva INT NOT NULL,
    Monto DECIMAL(10, 2) NOT NULL,
    Estado VARCHAR(50) DEFAULT 'Pendiente',
    Fecha_emision TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT FK_Reserva_Factura FOREIGN KEY (Nro_de_reserva)
        REFERENCES RESERVA_DE_TURNO(Nro_de_reserva) ON DELETE CASCADE
);
