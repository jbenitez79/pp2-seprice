FROM node:22-alpine AS builder

# Directorio de trabajo
WORKDIR /usr/src/app

# Copiamos archivos de dependencias
COPY package*.json ./

# Instalamos las dependencias
RUN npm install

# Copiamos el resto del código del frontend
COPY . .

# Pasamos la URL del backend como variable de entorno durante el build
ARG VITE_API_URL
ENV VITE_API_URL=$VITE_API_URL

# Construimos la aplicación para producción (por ej., Vite o React App)
RUN npm run build

# Etapa 2: Servir la aplicación estática (Nginx)
FROM nginx:alpine

# Copiamos los archivos generados de la etapa builder a Nginx
COPY --from=builder /usr/src/app/dist /usr/share/nginx/html

# Exponemos el puerto 80 para el frontend
EXPOSE 80

# Comando para ejecutar Nginx
CMD ["nginx", "-g", "daemon off;"]
