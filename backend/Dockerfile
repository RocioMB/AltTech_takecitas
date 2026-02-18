# Usamos la última imagen LTS de Node.js (¡Rápida y estable!)
# Alpine es una versión ligera, perfecta para contenedores
FROM node:20-alpine

# Creamos el directorio de trabajo dentro del contenedor
WORKDIR /usr/src/app

# Copiamos package.json para instalar las dependencias
# Esto es crucial para que Docker use su caché eficientemente
COPY package.json .

# Instalamos las dependencias
# (Instala dependencias de desarrollo como nodemon, aunque no lo usemos en 'start')
RUN npm install

# Copiamos el resto del código de la aplicación (incluyendo server.js)
COPY . .

# Exponemos el puerto que usa Express (4000)
EXPOSE 4000

# El comando de inicio ya está definido en docker-compose.yml,
# pero si quieres ejecutar solo el contenedor de la API, este es el comando por defecto:
CMD ["npm", "start"]