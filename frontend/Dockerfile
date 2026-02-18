FROM node:20-alpine

WORKDIR /app

COPY package.json .

RUN npm install

COPY . .

# Vite usa el puerto 5173 por defecto
EXPOSE 5173

# Host 0.0.0.0 es necesario para que Docker exponga el puerto fuera del contenedor
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]