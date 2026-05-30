-- Entidad: PACIENTE
CREATE TABLE PACIENTE (
    Nro_de_paciente INT PRIMARY KEY,
    Nombre VARCHAR(100) NOT NULL,
    Apellido VARCHAR(100) NOT NULL,
    DNI VARCHAR(20) UNIQUE NOT NULL,
    Teléfono VARCHAR(50),
    Historia_clinica TEXT
);

-- Entidad: RESERVA_DE_TURNO
-- Incluye la relación 1 a muchos con PACIENTE mediante Nro_de_paciente
CREATE TABLE RESERVA_DE_TURNO (
    Nro_de_reserva INT PRIMARY KEY,
    Fecha DATE NOT NULL,
    Día VARCHAR(20) NOT NULL,
    Hora TIME NOT NULL,
    Especialidad VARCHAR(100) NOT NULL,
    Nro_de_paciente INT NOT NULL,
    CONSTRAINT FK_Paciente_Reserva FOREIGN KEY (Nro_de_paciente) 
        REFERENCES PACIENTE(Nro_de_paciente) ON DELETE CASCADE
);

-- Entidad: DETALLE_DE_RESERVA
-- Se relaciona 1 a 1 con RESERVA_DE_TURNO usando el Nro_de_reserva como PK y FK
CREATE TABLE DETALLE_DE_RESERVA (
    Nro_de_reserva INT PRIMARY KEY,
    Modalidad VARCHAR(50),
    Condición VARCHAR(100),
    Número_de_consultorio VARCHAR(10),
    Profesional_asignado VARCHAR(150),
    CONSTRAINT FK_Reserva_Detalle FOREIGN KEY (Nro_de_reserva) 
        REFERENCES RESERVA_DE_TURNO(Nro_de_reserva) ON DELETE CASCADE
);
