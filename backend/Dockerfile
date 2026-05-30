FROM node:22-alpine

# Directorio de trabajo en el contenedor
WORKDIR /usr/src/app

# Copiamos los archivos de dependencias
COPY package*.json ./

# Instalamos las dependencias
RUN npm install

# Copiamos el resto del código del backend
COPY . .

# Exponemos el puerto del backend (4000)
EXPOSE 4000

# Comando para ejecutar la aplicación
CMD ["npm", "start"]
