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
## 🔧 Installation

### 1. Clone the repository

```bash
git clone https://github.com/SakilNathaniya/Url-shortner-api.git
cd url-shortener
2. Install dependencies
bash
Copy code
npm install
3. Setup environment variables
bash
Copy code
cp .env.example .env
Create .env.local when running locally without Docker.

🌱 Environment Variables
.env example
env
Copy code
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
For local development (.env.local)
env
Copy code
DB_HOST=localhost
REDIS_HOST=127.0.0.1
📜 Scripts
Command	Description
npm start serve	Run development server with lint + hot reload
npm run build	Compile TypeScript → dist
nps lint	Run TSLint on source files
nps clean	Remove dist directory
nps copy	Copy .env to dist
nps build:clean	Clean + build project

📁 Project Structure
bash
Copy code
.
├── src
│   ├── app.ts              # Express app setup
│   ├── server.ts           # Entry point
│   ├── config              # DB, Redis, env configs
│   ├── core
│   │   ├── controllers     # Routing controllers
│   │   ├── middlewares     # Custom middlewares
│   │   ├── services        # Service layer
│   │   ├── repositories    # Data layer
│   │   └── models          # TypeORM entities
│   ├── migrations          # DB migrations
│   └── utils               # Helpers
├── dist
├── .env
├── .env.local
├── package.json
├── package.scripts.js
└── tsconfig.json
▶️ Usage
Run locally with hot reload:

bash
Copy code
npm start serve
Health Check
bash
Copy code
GET /health
Example response:

json
Copy code
{
  "status": "ok",
  "timestamp": "2025-12-11T13:00:00.000Z",
  "env": "development"
}
🔗 API Endpoints
Method	Endpoint	Description
GET	/api	API metadata
GET	/health	Health check
POST	/api/url	Create short URL
GET	/:shortId	Redirect to long URL

Controllers under src/core/controllers are auto-discovered.

🐳 Docker Setup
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
Inside Docker, use hostnames:

DB_HOST=url-shortener-db

REDIS_HOST=url-shortener-redis

Locally, override with:

DB_HOST=localhost

REDIS_HOST=127.0.0.1

🤝 Contributing
bash
Copy code
git checkout -b feature/my-feature
git commit -am "Add some feature"
git push origin feature/my-feature
Then open a Pull Request.

📄 License
This project is licensed under the ISC License.