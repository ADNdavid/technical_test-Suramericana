# Suramericana - Personal Portfolio

 - Objective: A full-stack application featuring a Strapi (CMS) backend and a React frontend, completely containerized using Docker.

## 🎯 Description

 **Core Technologies:**
    <p align="left">
        <a href="https://skillicons.dev" target="blank">
            <img src="https://skillicons.dev/icons?i=js,react,mysql,docker,git,github,vscode,ai&theme=light&perline=9" />
        </a>
    </p>

- **Backend**: Strapi v4.24.4 - Headless CMS with 7 REST endpoints
- **Frontend**: React v19.0.0
- **Database**: MySQL 8.0
- **Containerization**: Docker + Docker Compose

## 📋 Backend - Content Types

- **Portfolio** - Main portfolio information
- **About Me** - Personal biography
- **Skills** - Professional skills with proficiency levels
- **Projects** - Portfolio projects with images and links
- **Contact** - Contact information

## 🛠️ Tech Stack

- **Backend**: Strapi v4.24.4
- **Database**: MySQL 8.0
- **Runtime**: Node.js 18-20
- **Containerization**: Docker & Docker Compose
- **Package Manager**: npm

## 📖 Documentation

- [.github/](.github/) - AI prompts history and compiled assistant logs.
- [Backend/docs/SEED_DATA.md](./Backend/docs/SEED_DATA.md) - Sample data setup template
- [.github/architecture-reasoning.md](.github/architecture-reasoning.md) - Solution to Exercise 3.
- [.github/ai-assisted-code-refactoring.md](.github/ai-assisted-code-refactoring.md) - Solution to Exercise 4.

## 🚀 Quick Start

### Prerequisites

- Docker
- Docker Compose

### Start with Docker

1. **From the project root directory**:
   ```bash
   docker-compose up --build

2. **Access URLs**:
   - Admin Panel: http://localhost:1337/admin
   - API: http://localhost:1337/api
   - Frontend: http://localhost:5173

3. **Stop Environment**:
   ```bash
   docker-compose down
   ```

### Backend Local Development

1. **Navigate to the Backend folder**:
   ```bash
   cd Backend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Copy environment variables template**:
   ```bash
   cp .env.example .env
   ```

4. **Start the development server**:
   ```bash
   npm run develop
   ```

5. **Access Panel**: http://localhost:1337/admin

## 📝 Environment Variables

See [`.env.example`](./.env.example) for all variables.

## 🐳 Docker Commands

```bash
# Start containers
docker-compose up --build

# Start in background
docker-compose up -d

# View logs
docker-compose logs -f strapi

# Stop containers
docker-compose down

# Stop and remove volumes
docker-compose down -v

# Access database
docker-compose exec db mysql -u strapi_user -p
```

## 📡 API Endpoints

All endpoints are prefixed with `/api`:

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/portfolio` | Get portfolio info |
| GET | `/about-me` | Get about me content |
| GET | `/skills` | List all skills |
| GET | `/projects` | List all projects |
| GET | `/contact` | Get contact information |

## Author

<h3 style="font-family: 'Agency FB', sans-serif;">Anderson David Sepúlveda</h3>
<p align="left">
  <a href="https://linkedin.com/in/adndavid" target="blank">
    <img src="https://skillicons.dev/icons?i=linkedin&theme=light" />
  </a>
  <a href="https://github.com/ADNdavid" target="blank">
    <img src="https://skillicons.dev/icons?i=github&theme=light" />
  </a>
</p>