# ---------- Base Image ----------
FROM node:22-slim

# ---------- App Directory ----------
WORKDIR /app

COPY package*.json ./
COPY package-scripts.js ./

RUN npm install

COPY . .

RUN npm run build

COPY .env ./dist/.env

EXPOSE 3000

# ---------- Start App ----------
CMD ["node", "dist/server.js"]
