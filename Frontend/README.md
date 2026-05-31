# Frontend - Pixel Portfolio

This React application is designed to run inside Docker while keeping the source code editable locally.

## Local development

Copy the example environment file:

```bash
cp .env.example .env
```

Start the frontend container from the project root:

```bash
docker-compose up --build frontend
```

Open the app at:

```text
http://localhost:5173
```

## Features

- React 19 with Vite
- React Router
- Axios
- TanStack Query
- CSS Modules for component styles
- Error boundary and friendly API error handling
- Skeleton loaders for asynchronous requests
- Pixel-art inspired UI elements
- Dockerized development environment with file sync

## Available scripts

- `npm run dev`
- `npm run build`
- `npm run preview`
- `npm test`
