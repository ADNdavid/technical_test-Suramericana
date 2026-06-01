# Build a Modern React Portfolio SPA

Create a production-ready Single Page Application (SPA) using React 19 (or the latest stable version above React 18) that consumes data from a Strapi Headless CMS backend through REST APIs.

## Project Goal

Develop a personal portfolio website that dynamically loads all content from a Strapi backend.

The application must be fully responsive, mobile-first, performant, maintainable, and follow clean architecture principles.

The visual style must be inspired by classic pixel-art video games while maintaining a professional portfolio appearance.

---

# Technical Requirements

## Frontend Stack

- React 19 (or latest stable version above React 18)
- Vite
- JavaScript
- React Router
- Axios
- TanStack Query (React Query)
- CSS Modules, SCSS Modules, or Styled Components
- Vitest
- React Testing Library
- ESLint
- Prettier

---

# Architecture

Follow Clean Architecture and a feature-based architecture.

```text
src/
│
├── app/
│   ├── router/
│   ├── providers/
│   └── layouts/
│
├── features/
│   ├── portfolio/
│   ├── about/
│   ├── skills/
│   ├── projects/
│   ├── products/
│   └── contact/
│
├── shared/
│   ├── api/
│   ├── hooks/
│   ├── ui/
│   ├── types/
│   ├── constants/
│   └── utils/
│
├── assets/
│
├── styles/
│
└── tests/
```

Use:

- Separation of concerns
- Reusable components
- SOLID principles
- Custom hooks
- Typed API contracts
- Scalable folder structure

---

# Application Content

The application must load all content dynamically from the Strapi backend.

## Hero / Portfolio Section

Display:

- Name
- Profession
- Short Description

API Endpoint:

```http
GET /api/portfolio
```

---

## About Me Section

Display:

- Biography

API Endpoint:

```http
GET /api/about-me
```

---

## Skills Section

Display:

- Skills list
- Pixel-art styled skill cards

API Endpoint:

```http
GET /api/skills
```

Requirements:

- Responsive grid
- Hover effects
- Animated appearance

---

## Projects Section

Display:

- Project image
- Project title
- Project description
- Technologies used
- External URL

API Endpoint:

```http
GET /api/projects?populate=*
```

Requirements:

- Responsive project grid
- Lazy-loaded images
- Pixel-art cards
- Smooth hover animations
- External links

---

## Contact Section

Display:

- Email
- LinkedIn
- GitHub

API Endpoint:

```http
GET /api/contact
```

---

# API Layer

Create a dedicated API layer.

Structure:

```text
shared/api/
├── axios.ts
├── portfolioApi.ts
├── aboutApi.ts
├── skillsApi.ts
├── projectsApi.ts
└── contactApi.ts
```

Requirements:

- Centralized Axios instance
- Environment-based API URL
- Request timeout configuration
- Error interceptors
- TypeScript support
- Consistent API response handling

---

# Loading States

Every asynchronous request must provide proper loading feedback.

Implement:

## Skeleton Components

Create pixel-art themed skeleton loaders for:

- Hero section
- Skills section
- Projects section
- Contact section

Requirements:

- Match final component dimensions
- Prevent layout shifts
- Improve perceived performance

---

# HTTP Status Handling

Handle all common HTTP responses.

## 200

Render data normally.

## 204

Display:

```text
No content available.
```

## 400

Display a user-friendly validation message.

## 401

Display:

```text
Unauthorized request.
```

## 403

Display:

```text
Access denied.
```

## 404

Display:

```text
Resource not found.
```

## 429

Display:

```text
Too many requests. Please try again later.
```

## 500+

Display:

```text
Something went wrong.
```

Requirements:

- Retry action button
- Friendly error UI
- Centralized error handling

---

# Error Boundary

Implement a global React Error Boundary.

Requirements:

- Fallback screen
- Error recovery button
- Error logging support
- Graceful crash handling

---

# Pixel Art Design System

Create a reusable pixel-art design system.

Visual Inspiration:

- SNES RPG interfaces
- Game Boy Advance menus
- Retro pixel-art games
- Classic 8-bit and 16-bit UI

Components:

- Pixel buttons
- Pixel cards
- Pixel badges
- Pixel panels
- Pixel modals
- Pixel navigation menu

Design Requirements:

- Pixel borders
- Pixel shadows
- Retro typography
- Pixelated visual details
- Consistent spacing system
- Modern usability standards

Suggested Color Palette:

- Dark background
- Retro blue
- Retro green
- Retro yellow
- Retro red
- Neutral grays

---

# Navigation

Create a sticky navigation bar.

Features:

- Smooth scrolling
- Active section highlighting
- Mobile hamburger menu
- Keyboard navigation
- Accessibility support

Sections:

- Home
- About
- Skills
- Projects
- Contact

---

# Responsive Design

Implement a mobile-first design.

Breakpoints:

```text
Mobile: 320px+
Tablet: 768px+
Desktop: 1024px+
Large Desktop: 1440px+
```

Requirements:

- Flexible layouts
- Responsive typography
- Responsive images
- Adaptive navigation
- Optimized mobile experience

---

# Accessibility

Follow accessibility best practices.

Requirements:

- Semantic HTML
- Keyboard navigation
- ARIA labels
- Proper focus management
- Accessible color contrast
- Screen reader support

Target:

- WCAG 2.1 AA compliance

---

# Performance Optimization

Requirements:

- Code splitting
- Route-based chunking
- Lazy loading
- Image optimization
- React Query caching
- Memoization where appropriate
- Lighthouse Performance Score above 90

---

# Docker Development Environment

The project must support local development while running inside Docker.

Requirements:

## Development Dockerfile

Create a Dockerfile optimized for development.

## Docker Compose

Provide a complete `docker-compose.yml`.

## Hot Reload Support

Developers must be able to:

- Edit files locally
- See changes reflected immediately inside the container
- Use Vite HMR without restarting containers

Example volume configuration:

```yaml
volumes:
  - .:/app
  - /app/node_modules
```

Vite configuration:

```typescript
server: {
  host: "0.0.0.0",
  port: 5173,
  watch: {
    usePolling: true
  }
}
```

---

# Environment Variables

Support:

```env
VITE_API_URL=http://localhost:1337/api
```

Create:

- `.env`
- `.env.example`

---

# Unit Testing

Use:

- Vitest
- React Testing Library

Create at least one test file.

Example:

```text
ProjectCard.test.tsx
```

Test cases:

- Renders project information correctly
- Displays loading state
- Displays error state
- Handles missing data gracefully

---

# Deliverables

Generate:

1. Complete React project structure.
2. README documentation.
3. API service layer.
4. React Query integration.
5. Feature-based architecture.
6. Reusable UI components.
7. Pixel-art design system.
8. Responsive layouts.
9. Loading skeleton components.
10. Error Boundary implementation.
11. HTTP status handling.
12. Dockerfile.
13. docker-compose.yml.
14. Vite configuration.
15. Environment variable configuration.
16. Unit test example.

The final result must be a production-ready React SPA capable of consuming the Strapi backend, featuring a pixel-art aesthetic, responsive design, robust error handling, scalable architecture, excellent developer experience, and seamless development inside Docker with hot reload support.