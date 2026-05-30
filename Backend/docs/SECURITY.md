# Security & Best Practices Guide

## Security Checklist

### ✅ Pre-Production

- [ ] Generate strong JWT secrets (32+ characters, random)
- [ ] Set `NODE_ENV=production`
- [ ] Configure `CORS_ORIGIN` to specific domain(s) only
- [ ] Enable HTTPS/SSL in reverse proxy
- [ ] Use environment variables for all secrets (never hardcode)
- [ ] Set `DATABASE_SSL=true` for database connections
- [ ] Configure database backups
- [ ] Enable database user with minimal required privileges
- [ ] Review and test authentication/authorization if needed
- [ ] Implement rate limiting on API endpoints
- [ ] Enable logging and monitoring
- [ ] Test error handling (don't expose sensitive info in errors)
- [ ] Review file upload restrictions
- [ ] Implement CSRF protection if needed
- [ ] Set security headers (via reverse proxy)
- [ ] Perform security audit/penetration testing

### ✅ Deployment

- [ ] Use Docker for consistent environments
- [ ] Keep Docker images updated
- [ ] Use .env files, never commit secrets
- [ ] Implement health checks
- [ ] Set resource limits (memory, CPU)
- [ ] Use secrets management (AWS Secrets, Vault, etc.)
- [ ] Implement CI/CD with security scanning
- [ ] Enable Docker container scanning
- [ ] Use private Docker registries
- [ ] Implement Web Application Firewall (WAF) if available

---

## Environment Variables Security

### Current Setup (Development)

```bash
JWT_SECRET=your_jwt_secret_key_change_me_in_production
ADMIN_JWT_SECRET=your_admin_jwt_secret_key_change_me_in_production
APP_KEYS=key1,key2,key3,key4
```

### Production Setup

Generate strong secrets:

```bash
# Generate JWT Secret (Linux/Mac)
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Generate 4 APP_KEYS
for i in {1..4}; do 
  node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
done | tr '\n' ','

# Generate API Token Salt
node -e "console.log(require('crypto').randomBytes(16).toString('hex'))"
```

Example production `.env`:

```bash
NODE_ENV=production
DATABASE_CLIENT=mysql
DATABASE_HOST=prod-db.example.com
DATABASE_PORT=3306
DATABASE_NAME=strapi_portfolio
DATABASE_USERNAME=strapi_prod
DATABASE_PASSWORD=<STRONG_PASSWORD>
DATABASE_SSL=true

JWT_SECRET=<GENERATED_32_CHAR_HEX>
ADMIN_JWT_SECRET=<GENERATED_32_CHAR_HEX>
APP_KEYS=<KEY1>,<KEY2>,<KEY3>,<KEY4>
API_TOKEN_SALT=<GENERATED_16_CHAR_HEX>
TRANSFER_TOKEN_SALT=<GENERATED_16_CHAR_HEX>

CORS_ORIGIN=https://yourdomain.com
HOST=0.0.0.0
PORT=1337
STRAPI_TELEMETRY_DISABLED=true
```

---

## Database Security

### User Privileges

Create a minimal privilege user for production:

```sql
-- Create production user with minimal privileges
CREATE USER 'strapi_prod'@'%' IDENTIFIED BY 'strong_password_here';

-- Grant only necessary privileges
GRANT SELECT, INSERT, UPDATE, DELETE, CREATE, ALTER, DROP, INDEX ON strapi_portfolio.* 
TO 'strapi_prod'@'%';

-- Revoke unnecessary privileges
REVOKE SUPER, GRANT OPTION ON *.* FROM 'strapi_prod'@'%';

-- Apply changes
FLUSH PRIVILEGES;
```

### Backup Strategy

```bash
# Automated daily backups
0 2 * * * mysqldump -u strapi_prod -p'password' strapi_portfolio > /backups/strapi_$(date +\%Y\%m\%d).sql

# Encrypted backups
mysqldump -u strapi_prod -p strapi_portfolio | gpg --encrypt -r your@email.com > backup.sql.gpg
```

### SSL/TLS Connections

Enable SSL for database connections:

```bash
# In .env
DATABASE_SSL=true

# With certificate verification
DATABASE_SSL_CA=/path/to/ca-cert.pem
DATABASE_SSL_CERT=/path/to/client-cert.pem
DATABASE_SSL_KEY=/path/to/client-key.pem
```

---

## API Security

### CORS Configuration

```javascript
// Restrict to specific origins
CORS_ORIGIN=https://yourdomain.com,https://app.yourdomain.com

// Not recommended for production
CORS_ORIGIN=* // ❌ DON'T DO THIS
```

### Rate Limiting (Recommended Addition)

Install rate limiting package:

```bash
npm install @strapi/plugin-rate-limiter
```

Configure in `config/plugins.js`:

```javascript
module.exports = {
  'rate-limiter': {
    enabled: true,
    config: {
      prefix: 'strapi:rate-limiter:',
      max: 600,
      timeWindow: '10 minutes',
      skipSuccessfulRequests: false,
      skipFailedRequests: false,
      whitelist: ['127.0.0.1'],
    },
  },
};
```

### Content Security

- **Never expose sensitive data** in error messages
- **Validate all input** (Strapi does this by default)
- **Sanitize output** for XSS protection
- **Use HTTP-only cookies** for sessions
- **Implement CSRF tokens** if needed

---

## Docker Security

### Build Best Practices

```dockerfile
# Use specific base image version (not latest)
FROM node:18-alpine AS build

# Don't run as root
USER node

# Use non-root user in production
FROM node:18-alpine
RUN addgroup -g 1001 -S nodejs
RUN adduser -S nextjs -u 1001
USER nextjs
```

### Container Security

```bash
# Run container with read-only filesystem
docker run --read-only --tmpfs /tmp my-app

# Limit memory usage
docker run -m 512m my-app

# Drop unnecessary capabilities
docker run --cap-drop ALL --cap-add NET_BIND_SERVICE my-app

# Scan image for vulnerabilities
docker scan my-app:latest
```

### Docker Compose Security

```yaml
services:
  strapi:
    build: .
    user: "node"
    read_only: true
    tmpfs:
      - /tmp
      - /app/.cache
    security_opt:
      - no-new-privileges:true
    cap_drop:
      - ALL
    cap_add:
      - NET_BIND_SERVICE
```

---

## Monitoring & Logging

### Application Logging

Monitor these events:

```bash
# View Strapi logs
docker-compose logs -f strapi

# Check for errors
docker-compose logs strapi | grep ERROR

# Monitor database connections
docker-compose logs db
```

### Health Checks

```bash
# Monitor endpoint
curl -i http://localhost:1337/admin

# Database health
docker-compose exec db mysqladmin ping -u strapi_user -p
```

### Metrics to Track

- Request response times
- Database query performance
- Error rates
- Authentication failures
- API rate limit hits
- Disk space usage
- Memory usage

---

## File Upload Security

### Restrictions (Configure in Strapi)

```javascript
// Maximum file size
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

// Allowed MIME types
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

// Virus scanning (optional)
// Use services like ClamAV or VirusTotal
```

### Best Practices

- [ ] Scan uploads for malware
- [ ] Store uploads outside web root
- [ ] Use CDN for serving files
- [ ] Implement file name sanitization
- [ ] Set appropriate file permissions
- [ ] Implement virus scanning

---

## Secrets Management

### Local Development

Use `.env` file (never commit):

```bash
# .env (DO NOT COMMIT)
JWT_SECRET=local_dev_secret_only
```

### Production

Use secrets management:

```bash
# AWS Secrets Manager
aws secretsmanager create-secret --name strapi/prod/jwt-secret

# Docker Secrets (Swarm)
echo "secret-value" | docker secret create jwt_secret -

# Kubernetes Secrets
kubectl create secret generic jwt-secret --from-literal=secret=value
```

---

## Regular Maintenance

- [ ] Update dependencies monthly: `npm update`
- [ ] Audit dependencies: `npm audit fix`
- [ ] Review security advisories: `npm audit`
- [ ] Rotate secrets quarterly
- [ ] Test disaster recovery
- [ ] Review access logs
- [ ] Update OS/Docker images
- [ ] Test backup restoration

---

## Incident Response

In case of security breach:

1. **Immediately** revoke compromised secrets
2. **Restart** containers with new secrets
3. **Rotate** database passwords
4. **Review** logs for unauthorized access
5. **Audit** data access and modifications
6. **Notify** stakeholders if needed
7. **Document** the incident
8. **Implement** preventive measures

---

## Additional Resources

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [Strapi Security Documentation](https://docs.strapi.io/developer-docs/latest/setup-deployment-guides/deployment.html#security)
- [Node.js Security Best Practices](https://nodejs.org/en/docs/guides/security/)
- [Docker Security](https://docs.docker.com/engine/security/)
- [MySQL Security](https://dev.mysql.com/doc/refman/8.0/en/security.html)

---

**Remember: Security is an ongoing process, not a one-time task.**
