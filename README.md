# URL Shortener API

A modern URL shortener API built with **Node.js**, **TypeScript**, **Express**, **TypeORM**, **PostgreSQL**, and **Redis**.  
It provides a clean architecture with dependency injection, automatic database migrations, Redis caching, and robust error handling.

---

## Features

- Create short URLs with customizable code length
- Rate limiting to prevent abuse
- Health check endpoint
- Graceful shutdown with database cleanup
- Supports PostgreSQL with TypeORM migrations
- Redis caching for performance
- Environment-based configuration for local development and Docker
- Validation and class-transformer integration with `routing-controllers`

---

## Table of Contents

- [Installation](#installation)
- [Environment Variables](#environment-variables)
- [Scripts](#scripts)
- [Project Structure](#project-structure)
- [Usage](#usage)
- [API Endpoints](#api-endpoints)
- [Docker Setup](#docker-setup)
- [Contributing](#contributing)
- [License](#license)

---

## Installation

1. Clone the repository:

git clone https://github.com/your-username/url-shortener.git
cd url-shortener
Install dependencies:

Copy code
npm install
Copy .env.example to .env and update the values:

bash
Copy code
cp .env.example .env
For local development, you can also create a .env.local to override .env variables.

## Enivorement Variables

2. Environment Variables:

.env example:
# Server
PORT=3000
NODE_ENV=development
BASE_URL=http://localhost:3000

# Database
DB_HOST=url-shortener-db
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your_db_password_here
DB_DATABASE=url-shortner

# Redis
REDIS_HOST=url-shortener-redis
REDIS_PORT=6379

# Rate Limiting
RATE_LIMIT_MAX=10
RATE_LIMIT_WINDOW_MS=3600000

# Short Code
CODE_LENGTH=6
CACHE_TTL=86400
Use .env.local with DB_HOST=localhost and REDIS_HOST=127.0.0.1 when running locally without Docker.

## Scripts
3. Scripts :

This project uses nps and nps-utils for task automation.

Script	Description
npm start serve	Run development server with linting and hot reload
npm run build	Compile TypeScript into dist directory
nps lint	Run TSLint on all source files
nps clean	Remove dist directory
nps copy	Copy .env file to dist
nps build:clean	Clean and build the project

## Project Structure
4. Project Structure:

.
├── src
│   ├── app.ts              # Express app setup
│   ├── server.ts           # Entry point
│   ├── config              # DB, Redis, env configurations
│   ├── core
│   │   ├── controllers     # Routing controllers
│   │   ├── middlewares     # Custom middlewares
│   │   ├── services        # Service layer
│   │   ├── repositories    # Custom middlewares
│   │   └── models          # TypeORM entities
│   └── migrations          # TypeORM migrations
│   └── utils               # Util helpers
├── dist                    # Compiled JS output
├── .env
├── .env.local
├── .env.dev
├── package.json
├── package.scripts.js       # NPS scripts
└── tsconfig.json

## Usage
5. Usage:

Run locally with hot reload

npm start serve

Health Check

http
GET /health
Response:

json
{
  "status": "ok",
  "timestamp": "2025-12-11T13:00:00.000Z",
  "env": "development"
}

## API Endpoints
6. Api Endpoints:

GET /api → API metadata

GET /health → Health check

Additional endpoints can be added under src/core/controllers and will be auto-discovered by routing-controllers.

## Docker Setup
7. Docker Setup:

To run the application with Docker:

yaml
Copy code
version: '3.9'
services:
  db:
    image: postgres:15
    environment:
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: your_db_password_here
      POSTGRES_DB: url-shortner
    ports:
      - "5432:5432"

  redis:
    image: redis:7
    ports:
      - "6379:6379"

  app:
    build: .
    ports:
      - "3000:3000"
    env_file:
      - .env
    depends_on:
      - db
      - redis
Inside Docker, .env hostnames (url-shortener-db, url-shortener-redis) are used.

Locally, override with .env.local (localhost, 127.0.0.1).

## Contributing
8. Contributing:

Fork the repository

Create your feature branch: git checkout -b feature/my-feature

Commit changes: git commit -am 'Add some feature'

Push to branch: git push origin feature/my-feature

Open a Pull Request

## License
9. License:

This project is licensed under the ISC License.