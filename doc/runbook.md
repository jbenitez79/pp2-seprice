# Runbook de Despliegue y Ejecución

Este documento describe los pasos necesarios para compilar y ejecutar todos los componentes de la aplicación (**Base de datos**, **Backend API**, y **Frontend Client**).

Se detallan tres modalidades de ejecución:
1. **Ejecución Completa mediante Podman Compose** (Recomendado para entornos integrados).
2. **Ejecución Individual mediante Contenedores Podman** (Usando comandos de consola de Podman).
3. **Ejecución Individual de forma Local** (Sin contenedores, ideal para desarrollo).

---

## Prerrequisitos

- **Podman** instalado en el sistema.
- **Podman Compose** (o soporte de `podman compose` nativo).
- **Node.js (versión 22 o superior)** y **npm** (solo para la ejecución local).

---

## 1. Ejecución Completa mediante Podman Compose

Esta opción compila y arranca todos los servicios de forma conjunta utilizando el archivo [docker-compose.yml](file:///c:/Users/benit/workspaces/PP2/docker-compose.yml) configurado en el proyecto.

### Pasos:

1. **Construir y levantar la pila de servicios:**
   Desde la raíz del proyecto, ejecute:
   ```bash
   podman compose up --build -d
   ```
   *(Nota: Si su instalación usa la herramienta externa, use `podman-compose up --build -d`)*

2. **Verificar el estado de los contenedores:**
   ```bash
   podman ps
   ```
   Debería ver tres contenedores en ejecución:
   - `seprise-db` (Puerto 5432)
   - `seprise-api` (Puerto 4000)
   - `seprise-client` (Puerto 8080)

3. **Ver logs en tiempo real:**
   ```bash
   podman compose logs -f
   ```

4. **Detener y remover los servicios:**
   ```bash
   podman compose down
   ```

---

## 2. Ejecución Individual mediante Contenedores Podman

Si prefiere levantar y probar cada servicio de manera individual utilizando Podman directamente sin Compose:

### Paso 1: Crear la red y el volumen de datos
Los contenedores necesitan comunicarse a través de una red compartida, y la base de datos requiere persistir sus datos.
```bash
# Crear red interna
podman network create seprise-network

# Crear volumen para PostgreSQL
podman volume create pgdata
```

### Paso 2: Levantar la Base de Datos (PostgreSQL)
Inicie el contenedor de base de datos exponiendo el puerto 5432 y ejecutando los scripts de inicialización de `script_db/`:
```bash
podman run -d --name seprise-db \
  --network seprise-network \
  -p 5432:5432 \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=seprise_db \
  -v pgdata:/var/lib/postgresql/data:Z \
  -v ./script_db/init.sql:/docker-entrypoint-initdb.d/init.sql:Z \
  postgres:15-alpine
```
*(Nota: El flag `:Z` es necesario en sistemas con SELinux activado para asegurar los permisos de volumen)*

### Paso 3: Levantar el Backend (API)
1. Construya la imagen del backend:
   ```bash
   podman build -t seprise-api ./backend
   ```
2. Ejecute el contenedor del backend conectándolo a la red y configurando las variables de entorno:
   ```bash
   podman run -d --name seprise-api \
     --network seprise-network \
     -p 4000:4000 \
     -e DB_HOST=seprise-db \
     -e DB_PORT=5432 \
     -e DB_USER=postgres \
     -e DB_PASSWORD=postgres \
     -e DB_NAME=seprise_db \
     -e PORT=4000 \
     seprise-api
   ```

### Paso 4: Levantar el Frontend (Client)
1. Construya la imagen del frontend pasando la dirección de la API como argumento de construcción:
   ```bash
   podman build --build-arg VITE_API_URL=http://localhost:4000 -t seprise-client ./frontend
   ```
2. Inicie el contenedor del cliente web:
   ```bash
   podman run -d --name seprise-client \
     --network seprise-network \
     -p 8080:80 \
     seprise-client
   ```

---

## 3. Ejecución Individual de Forma Local (Desarrollo)

Para trabajar de forma local sin usar contenedores en el backend y frontend (usando una base de datos local SQLite tal como está configurado el cliente Prisma del backend):

### Ejecución del Backend API:

1. Navegue al directorio del backend:
   ```bash
   cd backend
   ```
2. Instale las dependencias necesarias:
   ```bash
   npm install
   ```
3. Genere el cliente de Prisma:
   ```bash
   npx prisma generate
   ```
4. Aplique el esquema a la base de datos local SQLite (`dev.db`):
   ```bash
   npx prisma db push
   ```
5. *(Opcional)* Si desea poblar la base de datos con datos de prueba:
   ```bash
   npm run db:seed
   ```
6. Inicie el servidor de desarrollo del backend en el puerto 4000:
   ```bash
   npm run dev
   ```

### Ejecución del Frontend Client:

1. Navegue al directorio del frontend:
   ```bash
   cd ../frontend
   ```
2. Instale las dependencias:
   ```bash
   npm install
   ```
3. Inicie el servidor de desarrollo de Vite (por defecto se levantará en un puerto disponible, ej. 5173):
   ```bash
   npm run dev
   ```
4. Abra su navegador en la dirección provista por la consola (ej. `http://localhost:5173`).

---

## Comandos Útiles de Diagnóstico (Podman)

- **Ver el uso de recursos de los contenedores:**
  ```bash
  podman stats
  ```
- **Inspeccionar la red interna:**
  ```bash
  podman network inspect seprise-network
  ```
- **Limpiar todos los recursos inactivos (contenedores detendidos, imágenes sin usar, redes):**
  ```bash
  podman system prune -a
  ```
