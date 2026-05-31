FROM node:22-slim

# Directorio de trabajo en el contenedor
WORKDIR /usr/src/app

# Instalamos openssl necesario para el ORM Prisma
RUN apt-get update && apt-get install -y openssl && rm -rf /var/lib/apt/lists/*

# Copiamos los archivos de dependencias
COPY package*.json ./

# Instalamos las dependencias
RUN npm install

# Copiamos el resto del código del backend
COPY . .

# Generar el cliente de Prisma
RUN npx prisma generate

# Exponemos el puerto del backend (4000)
EXPOSE 4000

# Comando para ejecutar la aplicación
CMD ["npm", "start"]
