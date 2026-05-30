# Build a Portfolio Backend with Strapi

Create a backend application using the latest version of Strapi (v4+) as a Headless CMS.

## Objective

The backend will manage personal portfolio content and expose REST API endpoints that can be consumed by a React frontend application.

## Requirements

### General

- Use Strapi as the CMS.
- Enable REST API endpoints for all content types.
- Configure proper relations and media fields.
- Follow Strapi best practices.
- Include API documentation and examples of API responses.
- Ensure the API is ready to be consumed by a React application.
- Use draft and publish functionality where appropriate.

---

## Content Structure

### Portfolio

Represents the main portfolio information.

Fields:

- `name` (Text, Required)
- `profession` (Text, Required)
- `shortDescription` (Rich Text or Text, Required)

Example:

```json
{
  "name": "John Doe",
  "profession": "Full Stack Developer",
  "shortDescription": "Passionate about building scalable web applications."
}
```

---

### About Me

Contains personal biography information.

Fields:

- `biography` (Rich Text, Required)

Example:

```json
{
  "biography": "Software engineer with 5+ years of experience..."
}
```

---

### Skills

Stores a list of professional skills.

Fields:

- `name` (Text, Required)

Example:

```json
{
  "name": "React"
}
```

---

### Projects

Stores portfolio projects.

Fields:

- `title` (Text, Required)
- `description` (Rich Text, Required)
- `image` (Media, Single Image, Required)
- `technologies` (Repeatable Component or JSON Array)
- `url` (Text/URL, Optional)

Example:

```json
{
  "title": "Portfolio Website",
  "description": "Personal portfolio built with React and Strapi.",
  "image": "portfolio.jpg",
  "technologies": [
    "React",
    "Strapi",
    "PostgreSQL"
  ],
  "url": "https://myportfolio.com"
}
```

---

### Contact

Stores contact information.

Fields:

- `email` (Email, Required)
- `linkedin` (URL, Optional)
- `github` (URL, Optional)

Example:

```json
{
  "email": "john@example.com",
  "linkedin": "https://linkedin.com/in/johndoe",
  "github": "https://github.com/johndoe"
}
```

---

## API Requirements

Generate REST endpoints for:

### Portfolio

- GET /api/portfolio

### About Me

- GET /api/about-me

### Skills

- GET /api/skills

### Projects

- GET /api/projects
- GET /api/projects/:id

### Contact

- GET /api/contact

---

## Media Handling

- Configure image upload support for project images.
- Include media URLs in API responses.
- Enable image population using Strapi's populate functionality.

Example:

```http
GET /api/projects?populate=*
```

---

## Database

Use MySQL as the database.

Provide:

- Environment variables configuration
- Database connection setup
- Example `.env` file

---

## Deliverables

1. Complete Strapi project structure.
2. Content-Type definitions.
3. Components definitions (if needed).
4. API endpoint examples.
5. Example seed data.
6. MySQL configuration.
7. Instructions for local development.
8. Instructions for production deployment.
9. CORS configuration allowing requests from a React frontend running on:

```text
http://localhost:3000
```

10. Best practices for security, validation, and scalability.
11. Dockerfile

The final result should be a production-ready Strapi backend that serves as the CMS for a React-based portfolio website.