# Clínica SePrise - Sistema de Gestión de Consultorios

Bienvenido al repositorio del Sistema de Gestión de Consultorios para la **Clínica SePrise**. Esta aplicación permite la gestión integral de pacientes, reserva de turnos, registro de atenciones médicas y facturación.

---

## 🏗 Arquitectura de la Aplicación

El sistema está construido bajo una arquitectura de microservicios contenerizados utilizando Docker. Se divide en tres componentes principales que se comunican a través de una red interna aislada (`seprise-network`).

1. **Frontend (Aplicación Cliente):**
   - Desarrollado con **React** y empaquetado con **Vite**.
   - Provee la interfaz gráfica (UI) para la gestión de turnos y visualización de datos.
   - Utiliza un *multi-stage build* en Docker: compila la aplicación usando Node.js y luego sirve los archivos estáticos a través de un servidor ligero **Nginx**.

2. **Backend (API REST):**
   - Construido con **Node.js**, **Express** y **TypeScript**.
   - Maneja toda la lógica de negocio, validaciones y la autenticación mediante JWT (JSON Web Tokens).
   - Utiliza **Prisma ORM** para modelar e interactuar con la base de datos relacional de manera segura y tipada.

3. **Base de Datos:**
   - Motor relacional **PostgreSQL** (versión 15).
   - Almacena de forma persistente entidades críticas como Usuarios, Pacientes, Reservas, Atenciones Médicas, Consultorios y Facturas.
   - Cuenta con un volumen mapeado (`pgdata`) para evitar la pérdida de información al reiniciar los contenedores.

---

## 🚀 Cómo Ejecutar la Aplicación Localmente

La aplicación ha sido configurada para levantar toda su infraestructura con un solo comando gracias a `docker-compose`.

### Prerrequisitos
- Tener instalado **Docker** y **Docker Compose** en tu computadora.

### Pasos para el Despliegue

1. Abre una terminal en la carpeta raíz del proyecto.
2. Ejecuta el siguiente comando para construir las imágenes y levantar los servicios en segundo plano:

```bash
docker-compose up -d --build
```

3. **¡Listo!** El sistema se iniciará automáticamente. Durante el arranque del Backend, se ejecutará un script (`seed.ts`) que migrará las tablas a la base de datos y sembrará los usuarios por defecto.

### Puertos y Accesos
- **Frontend (Interfaz de Usuario):** [http://localhost:8080](http://localhost:8080)
- **Backend (API):** [http://localhost:4000](http://localhost:4000)
- **Base de Datos (PostgreSQL):** `localhost:5432`

Para detener la aplicación, ejecuta:
```bash
docker-compose down
```

---

## 🔐 Usuarios por Defecto (Acceso)

Una vez que hayas ingresado a [http://localhost:8080](http://localhost:8080), podrás iniciar sesión utilizando las siguientes credenciales precargadas en el sistema para probar los diferentes roles:

### Perfil Administrador
- **Email:** `admin@seprise.com`
- **Contraseña:** `secreto123`

### Perfil Doctor
- **Email:** `doctor@seprise.com`
- **Contraseña:** `secreto123`

*(Nota: En un entorno de producción real, estas credenciales deben ser cambiadas o eliminadas de los scripts de inicialización).*
