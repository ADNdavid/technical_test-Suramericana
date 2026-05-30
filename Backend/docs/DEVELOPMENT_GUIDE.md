# Development and Deployment Guide

## Table of Contents

1. [Local Development Setup](#local-development-setup)
2. [Running with Docker](#running-with-docker)
3. [Environment Variables](#environment-variables)
4. [Production Deployment](#production-deployment)
5. [Database Management](#database-management)
6. [Troubleshooting](#troubleshooting)

---

## Local Development Setup

### Prerequisites

- **Node.js**: v18 or v20
- **npm**: v9 or higher
- **MySQL**: v8.0 (or use Docker)
- **Git**

### Installation Steps

1. **Clone or navigate to the project directory:**

   ```bash
   cd technical_test-Suramericana
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Create a `.env` file from the example:**

   ```bash
   cp .env.example .env
   ```

4. **Update `.env` file with your local database credentials:**

   ```
   NODE_ENV=development
   DATABASE_CLIENT=mysql
   DATABASE_HOST=localhost
   DATABASE_PORT=3306
   DATABASE_NAME=strapi_portfolio
   DATABASE_USERNAME=strapi_user
   DATABASE_PASSWORD=strapi_password
   JWT_SECRET=your_local_jwt_secret
   ADMIN_JWT_SECRET=your_local_admin_secret
   APP_KEYS=key1,key2,key3,key4
   HOST=0.0.0.0
   PORT=1337
   ```

5. **Start the development server:**

   ```bash
   npm run develop
   ```

6. **Access the admin panel:**

   Open your browser and navigate to:
   ```
   http://localhost:1337/admin
   ```

7. **Create an admin user** when prompted on first access.

---

## Running with Docker

### Docker Prerequisites

- **Docker**: Latest version
- **Docker Compose**: Latest version

### Starting the Application

1. **Ensure `.env` file exists:**

   ```bash
   cp .env.example .env
   ```

2. **Build and start containers:**

   ```bash
   docker-compose up --build
   ```

   The application will start in the following order:
   - MySQL database (with health checks)
   - Strapi application (after database is ready)

3. **Access the application:**

   - **Admin Panel**: http://localhost:1337/admin
   - **API**: http://localhost:1337/api
   - **Database**: localhost:3306

4. **Stop the application:**

   ```bash
   docker-compose down
   ```

5. **Stop and remove all data:**

   ```bash
   docker-compose down -v
   ```

### Docker Commands Reference

```bash
# Start containers in background
docker-compose up -d

# View logs
docker-compose logs -f strapi

# Access MySQL container
docker-compose exec db mysql -u strapi_user -p

# Rebuild containers
docker-compose build --no-cache

# Remove all containers and volumes
docker-compose down -v
```

---

## Environment Variables

### Required Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `NODE_ENV` | production | Node environment (development/production) |
| `DATABASE_CLIENT` | mysql | Database type |
| `DATABASE_HOST` | db | Database host |
| `DATABASE_PORT` | 3306 | Database port |
| `DATABASE_NAME` | strapi_portfolio | Database name |
| `DATABASE_USERNAME` | strapi_user | Database user |
| `DATABASE_PASSWORD` | strapi_password | Database password |
| `JWT_SECRET` | - | JWT secret for API tokens (CHANGE IN PRODUCTION) |
| `ADMIN_JWT_SECRET` | - | Admin panel JWT secret (CHANGE IN PRODUCTION) |
| `APP_KEYS` | - | Encryption keys (comma-separated) |
| `HOST` | 0.0.0.0 | Server host |
| `PORT` | 1337 | Server port |

### Optional Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `CORS_ORIGIN` | http://localhost:3000 | CORS origin for frontend |
| `STRAPI_TELEMETRY_DISABLED` | true | Disable Strapi telemetry |
| `DATABASE_SSL` | false | Enable SSL for database connection |

### Generating Secure Secrets

For production, generate strong secrets:

```bash
# Generate JWT Secret
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Generate multiple APP_KEYS
for i in {1..4}; do node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"; done | tr '\n' ','
```

---

## Production Deployment

### Preparing for Production

1. **Build the application:**

   ```bash
   npm run build
   ```

2. **Set secure environment variables:**

   ```bash
   NODE_ENV=production
   JWT_SECRET=<generated-secret>
   ADMIN_JWT_SECRET=<generated-secret>
   APP_KEYS=<key1>,<key2>,<key3>,<key4>
   API_TOKEN_SALT=<generated-salt>
   TRANSFER_TOKEN_SALT=<generated-salt>
   ```

3. **Use a production-grade database:**

   - Set up a managed MySQL instance (AWS RDS, DigitalOcean, etc.)
   - Update `DATABASE_HOST`, `DATABASE_USERNAME`, and `DATABASE_PASSWORD`

4. **Configure CORS properly:**

   ```bash
   CORS_ORIGIN=https://yourdomain.com
   ```

### Docker Production Deployment

1. **Create a `.env` file with production values:**

   ```bash
   NODE_ENV=production
   DATABASE_HOST=your-db-host.com
   # ... other variables
   ```

2. **Deploy using Docker Compose:**

   ```bash
   docker-compose -f docker-compose.yml up -d
   ```

3. **Use a reverse proxy** (nginx, Apache) in front of Strapi

4. **Enable HTTPS** with SSL certificates

### Kubernetes Deployment (Optional)

For production at scale, consider:

1. Creating Kubernetes manifests for Strapi and MySQL
2. Using managed services like:
   - AWS ECS
   - Google Cloud Run
   - DigitalOcean App Platform
   - Heroku

---

## Database Management

### Accessing the Database

**Local MySQL:**

```bash
mysql -u strapi_user -p strapi_portfolio
```

**Docker MySQL:**

```bash
docker-compose exec db mysql -u strapi_user -p strapi_portfolio
```

### Backup Database

```bash
# Local
mysqldump -u strapi_user -p strapi_portfolio > backup.sql

# Docker
docker-compose exec db mysqldump -u strapi_user -p strapi_portfolio > backup.sql
```

### Restore Database

```bash
# Local
mysql -u strapi_user -p strapi_portfolio < backup.sql

# Docker
docker-compose exec -T db mysql -u strapi_user -p strapi_portfolio < backup.sql
```

### Database Migrations

Strapi handles migrations automatically. When you:

1. Start the application for the first time
2. Add new content types
3. Modify existing content types

The database schema is automatically updated.

---

## Troubleshooting

### Application Won't Start

**Error: "Database connection failed"**

```bash
# Check database connection
docker-compose logs db

# Verify database is running
docker-compose ps db

# Restart database
docker-compose restart db
```

**Error: "Port already in use"**

```bash
# Change port in docker-compose.yml or .env
PORT=1338
```

### Database Issues

**Database doesn't exist:**

```bash
# Docker will create it automatically on first run
# Check docker-compose logs for errors
docker-compose logs db
```

**Connection timeout:**

- Ensure database is running: `docker-compose ps`
- Check network: `docker network ls`
- Verify credentials in `.env`

### Media Upload Issues

**Uploads not persisting:**

```bash
# Check uploads directory permissions
docker-compose exec strapi ls -la /app/public/uploads

# Verify volume mounts in docker-compose.yml
```

### Memory Issues

**Out of memory errors:**

```bash
# Increase Node.js memory
NODE_OPTIONS=--max-old-space-size=2048 npm start

# Or in docker-compose.yml, add environment variable
```

### Clearing Cache

```bash
# Remove build cache
rm -rf .strapi-updater.json
rm -rf build/
rm -rf dist/
rm -rf node_modules/.cache

# Rebuild
npm install
npm run build
```

---

## Monitoring and Logs

### Docker Logs

```bash
# View all logs
docker-compose logs -f

# View Strapi logs only
docker-compose logs -f strapi

# View last 100 lines
docker-compose logs --tail 100 strapi

# View logs with timestamps
docker-compose logs -f --timestamps strapi
```

### Application Health Check

```bash
# Check Strapi health
curl http://localhost:1337/admin

# Check API
curl http://localhost:1337/api/portfolio
```

---

## Next Steps

1. **Access Admin Panel**: http://localhost:1337/admin
2. **Create Content**: Add portfolio, projects, and skills data
3. **Test API**: Visit http://localhost:1337/api/portfolio
4. **Configure Frontend**: Point React app to `http://localhost:1337/api`
5. **Review Security**: Before production, review security best practices

---

## Additional Resources

- [Strapi Documentation](https://docs.strapi.io)
- [MySQL Documentation](https://dev.mysql.com/doc/)
- [Docker Documentation](https://docs.docker.com/)
- [Environment Variables Best Practices](https://12factor.net/config)
