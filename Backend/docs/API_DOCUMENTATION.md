# Portfolio Backend API Documentation

## Overview

This is the REST API documentation for the Portfolio Backend built with Strapi v4. The API provides endpoints to manage and retrieve portfolio content including projects, skills, contact information, and personal biography.

## Base URL

```
http://localhost:1337/api
```

## Authentication

Currently, the API is publicly available without authentication. For production deployments, consider implementing API tokens or JWT authentication.

---

## Endpoints

### Portfolio

#### Get Portfolio Information

```http
GET /api/portfolio
```

**Response (200 OK):**

```json
{
  "data": {
    "id": 1,
    "attributes": {
      "name": "John Doe",
      "profession": "Full Stack Developer",
      "shortDescription": "<p>Passionate about building scalable web applications with modern technologies.</p>",
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z",
      "publishedAt": "2024-01-15T10:30:00.000Z"
    }
  },
  "meta": {}
}
```

---

### About Me

#### Get About Me Information

```http
GET /api/about-me
```

**Response (200 OK):**

```json
{
  "data": {
    "id": 1,
    "attributes": {
      "biography": "<p>Software engineer with 5+ years of experience in full-stack development...</p>",
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z",
      "publishedAt": "2024-01-15T10:30:00.000Z"
    }
  },
  "meta": {}
}
```

---

### Skills

#### Get All Skills

```http
GET /api/skills
```

**Query Parameters:**

- `pagination[page]`: Page number (default: 1)
- `pagination[pageSize]`: Items per page (default: 25, max: 100)
- `sort`: Sort by field (e.g., `sort=name:asc`)
- `filters[name][$contains]`: Filter by skill name

**Response (200 OK):**

```json
{
  "data": [
    {
      "id": 1,
      "attributes": {
        "name": "React",
        "description": "JavaScript library for building user interfaces",
        "level": "Expert",
        "createdAt": "2024-01-15T10:30:00.000Z",
        "updatedAt": "2024-01-15T10:30:00.000Z",
        "publishedAt": "2024-01-15T10:30:00.000Z"
      }
    },
    {
      "id": 2,
      "attributes": {
        "name": "Node.js",
        "description": "JavaScript runtime for building server-side applications",
        "level": "Advanced",
        "createdAt": "2024-01-15T11:00:00.000Z",
        "updatedAt": "2024-01-15T11:00:00.000Z",
        "publishedAt": "2024-01-15T11:00:00.000Z"
      }
    }
  ],
  "meta": {
    "pagination": {
      "page": 1,
      "pageSize": 25,
      "pageCount": 1,
      "total": 2
    }
  }
}
```

#### Get Single Skill

```http
GET /api/skills/:id
```

**Response (200 OK):**

```json
{
  "data": {
    "id": 1,
    "attributes": {
      "name": "React",
      "description": "JavaScript library for building user interfaces",
      "level": "Expert",
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z",
      "publishedAt": "2024-01-15T10:30:00.000Z"
    }
  },
  "meta": {}
}
```

---

### Projects

#### Get All Projects

```http
GET /api/projects?populate=*
```

**Query Parameters:**

- `pagination[page]`: Page number (default: 1)
- `pagination[pageSize]`: Items per page (default: 25, max: 100)
- `sort`: Sort by field (e.g., `sort=createdAt:desc`)
- `filters[featured][$eq]`: Filter by featured status
- `populate`: Populate related data (use `populate=*` for all fields including image)

**Response (200 OK):**

```json
{
  "data": [
    {
      "id": 1,
      "attributes": {
        "title": "Portfolio Website",
        "description": "<p>Personal portfolio built with React and Strapi.</p>",
        "technologies": ["React", "Strapi", "PostgreSQL"],
        "url": "https://myportfolio.com",
        "github": "https://github.com/johndoe/portfolio",
        "featured": true,
        "completionDate": "2024-01-10",
        "image": {
          "data": {
            "id": 1,
            "attributes": {
              "name": "portfolio.jpg",
              "alternativeText": "Portfolio website screenshot",
              "caption": "",
              "width": 1920,
              "height": 1080,
              "formats": {
                "large": {
                  "ext": ".jpg",
                  "url": "/uploads/large_portfolio_abc123.jpg",
                  "hash": "large_portfolio_abc123",
                  "mime": "image/jpeg",
                  "name": "large_portfolio.jpg",
                  "path": null,
                  "size": 150,
                  "width": 1000,
                  "height": 563
                },
                "small": {
                  "ext": ".jpg",
                  "url": "/uploads/small_portfolio_abc123.jpg",
                  "hash": "small_portfolio_abc123",
                  "mime": "image/jpeg",
                  "name": "small_portfolio.jpg",
                  "path": null,
                  "size": 40,
                  "width": 500,
                  "height": 281
                },
                "medium": {
                  "ext": ".jpg",
                  "url": "/uploads/medium_portfolio_abc123.jpg",
                  "hash": "medium_portfolio_abc123",
                  "mime": "image/jpeg",
                  "name": "medium_portfolio.jpg",
                  "path": null,
                  "size": 90,
                  "width": 750,
                  "height": 422
                },
                "thumbnail": {
                  "ext": ".jpg",
                  "url": "/uploads/thumbnail_portfolio_abc123.jpg",
                  "hash": "thumbnail_portfolio_abc123",
                  "mime": "image/jpeg",
                  "name": "thumbnail_portfolio.jpg",
                  "path": null,
                  "size": 15,
                  "width": 245,
                  "height": 138
                }
              },
              "hash": "portfolio_abc123",
              "ext": ".jpg",
              "mime": "image/jpeg",
              "size": 250,
              "url": "/uploads/portfolio_abc123.jpg",
              "previewUrl": null,
              "provider": "local",
              "provider_metadata": null,
              "createdAt": "2024-01-10T10:30:00.000Z",
              "updatedAt": "2024-01-10T10:30:00.000Z"
            }
          }
        },
        "createdAt": "2024-01-10T10:30:00.000Z",
        "updatedAt": "2024-01-10T10:30:00.000Z",
        "publishedAt": "2024-01-10T10:30:00.000Z"
      }
    }
  ],
  "meta": {
    "pagination": {
      "page": 1,
      "pageSize": 25,
      "pageCount": 1,
      "total": 1
    }
  }
}
```

#### Get Single Project

```http
GET /api/projects/:id?populate=*
```

**Response (200 OK):**

```json
{
  "data": {
    "id": 1,
    "attributes": {
      "title": "Portfolio Website",
      "description": "<p>Personal portfolio built with React and Strapi.</p>",
      "technologies": ["React", "Strapi", "PostgreSQL"],
      "url": "https://myportfolio.com",
      "github": "https://github.com/johndoe/portfolio",
      "featured": true,
      "completionDate": "2024-01-10",
      "image": {
        "data": {
          "id": 1,
          "attributes": {
            "name": "portfolio.jpg",
            "url": "/uploads/portfolio_abc123.jpg"
          }
        }
      },
      "createdAt": "2024-01-10T10:30:00.000Z",
      "updatedAt": "2024-01-10T10:30:00.000Z",
      "publishedAt": "2024-01-10T10:30:00.000Z"
    }
  },
  "meta": {}
}
```

---

### Contact

#### Get Contact Information

```http
GET /api/contact
```

**Response (200 OK):**

```json
{
  "data": {
    "id": 1,
    "attributes": {
      "email": "john@example.com",
      "linkedin": "https://linkedin.com/in/johndoe",
      "github": "https://github.com/johndoe",
      "twitter": "https://twitter.com/johndoe",
      "phone": "+1234567890",
      "location": "New York, USA",
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z",
      "publishedAt": "2024-01-15T10:30:00.000Z"
    }
  },
  "meta": {}
}
```

---

## Error Responses

### 404 Not Found

```json
{
  "data": null,
  "error": {
    "status": 404,
    "name": "NotFoundError",
    "message": "Not Found",
    "details": {}
  }
}
```

### 500 Internal Server Error

```json
{
  "data": null,
  "error": {
    "status": 500,
    "name": "ApplicationError",
    "message": "An error occurred",
    "details": {}
  }
}
```

---

## CORS Configuration

The API is configured to accept requests from:
- `http://localhost:3000` (React development server)

To add additional origins, modify the `CORS_ORIGIN` environment variable:

```bash
CORS_ORIGIN=http://localhost:3000,http://localhost:3001,https://example.com
```

---

## Rate Limiting

Currently, no rate limiting is implemented. For production, consider implementing rate limiting to protect against abuse.

---

## Best Practices

### 1. **Always Populate Media Fields**

When fetching projects, use `populate=*` or `populate=image` to include image URLs:

```http
GET /api/projects?populate=image
```

### 2. **Use Pagination**

Implement pagination for large datasets:

```http
GET /api/skills?pagination[page]=2&pagination[pageSize]=10
```

### 3. **Filter and Sort**

Use filtering and sorting to optimize queries:

```http
GET /api/projects?sort=createdAt:desc&filters[featured][$eq]=true
```

### 4. **Handle Publishing States**

In production, use draft and publish functionality to manage content visibility.

---

## Example JavaScript Fetch Requests

### Fetch All Projects with Images

```javascript
const fetchProjects = async () => {
  try {
    const response = await fetch('http://localhost:1337/api/projects?populate=*');
    const data = await response.json();
    console.log(data.data);
  } catch (error) {
    console.error('Error fetching projects:', error);
  }
};
```

### Fetch Portfolio Info

```javascript
const fetchPortfolio = async () => {
  try {
    const response = await fetch('http://localhost:1337/api/portfolio');
    const data = await response.json();
    console.log(data.data.attributes);
  } catch (error) {
    console.error('Error fetching portfolio:', error);
  }
};
```

### Fetch Skills with Filtering

```javascript
const fetchSkills = async () => {
  try {
    const response = await fetch(
      'http://localhost:1337/api/skills?sort=name:asc&pagination[pageSize]=100'
    );
    const data = await response.json();
    console.log(data.data);
  } catch (error) {
    console.error('Error fetching skills:', error);
  }
};
```

---

## Support

For more information, visit [Strapi Documentation](https://docs.strapi.io).
