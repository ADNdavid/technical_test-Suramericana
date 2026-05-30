# Deployment Guide

This guide covers deploying the Strapi Portfolio Backend to various platforms.

## Table of Contents

1. [Docker Local](#docker-local)
2. [AWS](#aws)
3. [DigitalOcean](#digitalocean)
4. [Heroku](#heroku)
5. [Google Cloud](#google-cloud)

---

## Docker Local

### Prerequisites

- Docker
- Docker Compose

### Steps

1. **Clone repository and navigate:**
   ```bash
   cd technical_test-Suramericana
   ```

2. **Create `.env` file:**
   ```bash
   cp .env.example .env
   ```

3. **Start containers:**
   ```bash
   docker-compose up --build
   ```

4. **Access:**
   - Admin: http://localhost:1337/admin
   - API: http://localhost:1337/api

---

## AWS (ECS + RDS)

### Prerequisites

- AWS account
- AWS CLI configured
- Docker image in ECR (Amazon Elastic Container Registry)

### Steps

1. **Create RDS MySQL Instance:**
   ```bash
   # Via AWS Console or CLI
   aws rds create-db-instance \
     --db-instance-identifier strapi-portfolio-db \
     --db-instance-class db.t3.micro \
     --engine mysql \
     --master-username strapi_user \
     --master-user-password 'YourSecurePassword' \
     --allocated-storage 20 \
     --publicly-accessible false
   ```

2. **Push Docker image to ECR:**
   ```bash
   # Create ECR repository
   aws ecr create-repository --repository-name portfolio-backend

   # Build and push image
   docker build -t portfolio-backend:latest .
   docker tag portfolio-backend:latest YOUR_ACCOUNT_ID.dkr.ecr.us-east-1.amazonaws.com/portfolio-backend:latest
   docker push YOUR_ACCOUNT_ID.dkr.ecr.us-east-1.amazonaws.com/portfolio-backend:latest
   ```

3. **Create ECS Task Definition:**
   ```json
   {
     "family": "strapi-portfolio",
     "networkMode": "awsvpc",
     "requiresCompatibilities": ["FARGATE"],
     "cpu": "256",
     "memory": "512",
     "containerDefinitions": [
       {
         "name": "strapi",
         "image": "YOUR_ACCOUNT_ID.dkr.ecr.us-east-1.amazonaws.com/portfolio-backend:latest",
         "portMappings": [
           {
             "containerPort": 1337,
             "hostPort": 1337,
             "protocol": "tcp"
           }
         ],
         "environment": [
           {
             "name": "NODE_ENV",
             "value": "production"
           },
           {
             "name": "DATABASE_HOST",
             "value": "strapi-portfolio-db.c9akciq32.us-east-1.rds.amazonaws.com"
           }
         ],
         "secrets": [
           {
             "name": "JWT_SECRET",
             "valueFrom": "arn:aws:secretsmanager:us-east-1:ACCOUNT_ID:secret:strapi/jwt"
           },
           {
             "name": "DATABASE_PASSWORD",
             "valueFrom": "arn:aws:secretsmanager:us-east-1:ACCOUNT_ID:secret:strapi/db-password"
           }
         ]
       }
     ]
   }
   ```

4. **Create ECS Service:**
   ```bash
   aws ecs create-service \
     --cluster portfolio-cluster \
     --service-name strapi-service \
     --task-definition strapi-portfolio:1 \
     --desired-count 2 \
     --launch-type FARGATE \
     --network-configuration "awsvpcConfiguration={subnets=[subnet-xxx],securityGroups=[sg-xxx]}"
   ```

---

## DigitalOcean (App Platform)

### Prerequisites

- DigitalOcean account
- GitHub repository with code

### Steps

1. **Connect GitHub Repository:**
   - Go to DigitalOcean App Platform
   - Click "Create App"
   - Select GitHub repository

2. **Configure App Spec:**
   ```yaml
   name: portfolio-backend
   services:
     - name: strapi
       github:
         repo: your-username/technical_test-Suramericana
         branch: main
       build_command: npm install && npm run build
       run_command: npm start
       http_port: 1337
       health_check:
         http_path: /admin
       envs:
         - key: NODE_ENV
           value: production
         - key: DATABASE_HOST
           scope: RUN_AND_BUILD_TIME
           value: ${db.HOSTNAME}
         - key: DATABASE_USERNAME
           scope: RUN_AND_BUILD_TIME
           value: strapi_user
         - key: DATABASE_NAME
           scope: RUN_AND_BUILD_TIME
           value: strapi_portfolio

   databases:
     - name: db
       engine: MYSQL
       version: "8"
   ```

3. **Deploy:**
   - Review configuration
   - Click "Deploy"
   - Monitor deployment status

---

## Heroku

### Prerequisites

- Heroku account
- Heroku CLI installed

### Steps

1. **Create Heroku app:**
   ```bash
   heroku create portfolio-backend
   ```

2. **Add MySQL add-on:**
   ```bash
   heroku addons:create cleardb:ignite
   ```

3. **Set environment variables:**
   ```bash
   heroku config:set NODE_ENV=production
   heroku config:set JWT_SECRET=$(node -e "console.log(require('crypto').randomBytes(32).toString('hex'))")
   heroku config:set ADMIN_JWT_SECRET=$(node -e "console.log(require('crypto').randomBytes(32).toString('hex'))")
   ```

4. **Add Procfile:**
   ```
   web: npm start
   ```

5. **Deploy:**
   ```bash
   git push heroku main
   ```

6. **View logs:**
   ```bash
   heroku logs --tail
   ```

**Note:** Heroku's free tier has limitations. Consider paid dynos for production.

---

## Google Cloud (Cloud Run + Cloud SQL)

### Prerequisites

- Google Cloud account
- gcloud CLI installed
- Docker image in Google Container Registry

### Steps

1. **Create Cloud SQL MySQL Instance:**
   ```bash
   gcloud sql instances create strapi-db \
     --database-version=MYSQL_8_0 \
     --tier=db-f1-micro \
     --region=us-central1
   ```

2. **Create database:**
   ```bash
   gcloud sql databases create strapi_portfolio --instance=strapi-db
   ```

3. **Create Cloud SQL user:**
   ```bash
   gcloud sql users create strapi_user \
     --instance=strapi-db \
     --password=SecurePassword123
   ```

4. **Build and push Docker image:**
   ```bash
   docker build -t gcr.io/YOUR_PROJECT_ID/portfolio-backend:latest .
   docker push gcr.io/YOUR_PROJECT_ID/portfolio-backend:latest
   ```

5. **Deploy to Cloud Run:**
   ```bash
   gcloud run deploy portfolio-backend \
     --image gcr.io/YOUR_PROJECT_ID/portfolio-backend:latest \
     --platform managed \
     --region us-central1 \
     --memory 512Mi \
     --set-env-vars NODE_ENV=production,\
   DATABASE_HOST=CLOUD_SQL_IP,\
   DATABASE_NAME=strapi_portfolio,\
   DATABASE_USERNAME=strapi_user
   ```

6. **Configure Cloud Run with Cloud SQL:**
   ```bash
   gcloud run services update portfolio-backend \
     --add-cloudsql-instances YOUR_PROJECT_ID:us-central1:strapi-db
   ```

---

## Reverse Proxy Configuration

### Nginx

```nginx
upstream strapi {
    server localhost:1337;
}

server {
    listen 80;
    server_name yourdomain.com;

    # Redirect HTTP to HTTPS
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name yourdomain.com;

    ssl_certificate /etc/ssl/certs/cert.pem;
    ssl_certificate_key /etc/ssl/private/key.pem;

    # Security headers
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;

    location / {
        proxy_pass http://strapi;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

### Apache

```apache
<VirtualHost *:80>
    ServerName yourdomain.com
    Redirect permanent / https://yourdomain.com/
</VirtualHost>

<VirtualHost *:443>
    ServerName yourdomain.com

    SSLEngine on
    SSLCertificateFile /etc/ssl/certs/cert.pem
    SSLCertificateKeyFile /etc/ssl/private/key.pem

    ProxyPreserveHost On
    ProxyPass / http://localhost:1337/
    ProxyPassReverse / http://localhost:1337/

    # Security headers
    Header always set Strict-Transport-Security "max-age=31536000; includeSubDomains"
    Header always set X-Frame-Options "SAMEORIGIN"
    Header always set X-Content-Type-Options "nosniff"
</VirtualHost>
```

---

## Database Backups

### Automated Backups (AWS RDS)

```bash
# Enable automated backups in AWS Console
# Or via CLI:
aws rds modify-db-instance \
  --db-instance-identifier strapi-portfolio-db \
  --backup-retention-period 7 \
  --preferred-backup-window "03:00-04:00"
```

### Manual Backups

```bash
# Local
mysqldump -u strapi_user -p strapi_portfolio > backup.sql

# Docker
docker-compose exec db mysqldump -u strapi_user -p strapi_portfolio > backup.sql

# AWS RDS
aws rds create-db-snapshot \
  --db-instance-identifier strapi-portfolio-db \
  --db-snapshot-identifier strapi-backup-$(date +%Y%m%d)
```

---

## Monitoring & Uptime

### Health Checks

Most platforms support health checks:

```bash
# Health endpoint
GET http://yourdomain.com/admin

# Returns 200 if healthy
```

### Logging

Configure logging for your platform:

```bash
# Docker
docker logs -f container_id

# Kubernetes
kubectl logs -f deployment/strapi

# Cloud Provider
# AWS CloudWatch, Google Cloud Logging, Azure Monitor, etc.
```

### Alerts

Set up alerts for:
- High response times
- Database connection failures
- Low disk space
- High memory usage
- API errors

---

## Scaling Considerations

- **Horizontal**: Run multiple Strapi instances behind load balancer
- **Database**: Use read replicas for read-heavy workloads
- **CDN**: Use CDN for static assets and images
- **Cache**: Implement Redis for caching
- **Async Jobs**: Use Strapi webhooks or job queue

---

## Troubleshooting Deployment

### Application won't start
```bash
# Check logs
docker logs container_id

# Verify environment variables
docker inspect container_id

# Check database connectivity
telnet db_host 3306
```

### Database connection fails
```bash
# Verify credentials
mysql -h host -u username -p database_name

# Check security groups/firewall
# Ensure database allows connection from app

# Restart database
# May be temporarily unavailable
```

### Performance issues
```bash
# Check database performance
EXPLAIN SELECT * FROM your_table;

# Monitor resource usage
docker stats

# Check Strapi logs for slow queries
```

---

## Post-Deployment Checklist

- [ ] Database backups configured
- [ ] HTTPS/SSL enabled
- [ ] Monitoring and alerts set up
- [ ] Logging enabled
- [ ] Error tracking configured
- [ ] Performance monitored
- [ ] Security headers verified
- [ ] CORS properly configured
- [ ] Admin credentials secured
- [ ] API documentation accessible
- [ ] Load testing completed
- [ ] Disaster recovery plan ready

---

## Additional Resources

- [Strapi Deployment Guides](https://docs.strapi.io/developer-docs/latest/setup-deployment-guides/deployment.html)
- [Docker Deployment Best Practices](https://docs.docker.com/config/containers/resource_constraints/)
- [AWS ECS Documentation](https://docs.aws.amazon.com/ecs/)
- [DigitalOcean App Platform](https://docs.digitalocean.com/products/app-platform/)
- [Google Cloud Run](https://cloud.google.com/run/docs)
