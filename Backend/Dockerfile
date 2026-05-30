# Build stage
FROM node:18-alpine as build

WORKDIR /app

ENV CI=true

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# 1. Declaramos las variables provisionales para el build
ARG NODE_ENV=production
ARG JWT_SECRET=bW9kZXJuLXN0cmFwaS1qd3Qtc2VjcmV0LTIwMjYtc3VwZXItc2FmZQ==
ARG ADMIN_JWT_SECRET=YWRtaW4tcGFuZWwtand0LXNlY3JldC1rZXktMjAyNi1zdHJvbmc=
ARG APP_KEYS=RjVBN3g5SzJtUDRwUTFTdg==,TDNLOGo0TTVuNlA3cVJTdA==,VjJXNHg1WjZoN004bjlRUg==,SDFLMm0zTjRwNVExNlI3dQ==
ARG API_TOKEN_SALT=YXBpLXRva2VuLXNhbHQtZ2VuZXJhdGVkLWZvci1idWlsZC1vbmx5
ARG TRANSFER_TOKEN_SALT=dHJhbnNmZXItdG9rZW4tc2FsdC1zdHJhcGktYnVpbGQtMjAyNg==

# 2. Convertimos los ARGs en Variables de Entorno temporales para el comando 'build'
ENV NODE_ENV=$NODE_ENV
ENV JWT_SECRET=$JWT_SECRET
ENV ADMIN_JWT_SECRET=$ADMIN_JWT_SECRET
ENV APP_KEYS=$APP_KEYS
ENV API_TOKEN_SALT=$API_TOKEN_SALT
ENV TRANSFER_TOKEN_SALT=$TRANSFER_TOKEN_SALT

# Build Strapi
RUN npm run build

# Production stage
FROM node:18-alpine

WORKDIR /app

# Install dumb-init for proper signal handling
RUN apk add --no-cache dumb-init

# Copy package files
COPY package*.json ./

# Install production dependencies
RUN npm install --omit=dev && npm cache clean --force

# Copy built application from build stage
COPY --from=build /app/.next* ./.next/
COPY --from=build /app/dist* ./dist/
COPY --from=build /app/build* ./build/

# Copy public and src directories if needed
COPY public* ./public/
COPY src* ./src/
COPY strapi* ./strapi/
COPY config ./config

# Create app directory structure
RUN mkdir -p ./uploads ./logs

# Set environment
ENV NODE_ENV=production

# Expose port
EXPOSE 1337

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=40s --retries=3 \
  CMD node -e "require('http').get('http://localhost:1337/admin', (res) => {if (res.statusCode !== 200) throw new Error(res.statusCode)})"

# Use dumb-init to handle signals properly
ENTRYPOINT ["dumb-init", "--"]

# Start Strapi
CMD ["npm", "start"]
