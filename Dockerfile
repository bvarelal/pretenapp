# Usar la imagen de Node.js para construir la aplicación
FROM node:22.13.1 AS build-stage
WORKDIR /app

# Copiar archivos clave antes de instalar dependencias
COPY package.json package-lock.json ./
COPY .postcssrc.json ./

# Instalar dependencias asegurando versiones correctas
RUN npm cache clean --force && rm -rf node_modules && npm install --legacy-peer-deps
RUN npm install -D postcss tailwindcss autoprefixer --legacy-peer-deps

# Copiar el resto del código fuente
COPY . .

# Verificar archivos dentro del contenedor antes de la compilación
RUN ls -la /app
RUN ls -la /app/src
RUN ls -la /app/node_modules/.bin
RUN npx tailwindcss -v
RUN npx postcss --version

# Construir la aplicación Angular
RUN npm run build --configuration=production

# Usar una imagen de Nginx para servir la aplicación Angular
FROM nginx:stable-alpine AS test-stage
COPY --from=build-stage /app/dist/angular-tailwind/browser /usr/share/nginx/html
COPY default.conf /etc/nginx/conf.d/default.conf

# Exponer el puerto 80
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
