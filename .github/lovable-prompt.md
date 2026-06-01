# Portfolio Generation Prompt

## Master Prompt

> Build a **personal portfolio web app** in **pure JavaScript (JSX, no TypeScript)** using **Vite + React 19**. It must showcase a developer/designer with a modern, minimal, Apple-like aesthetic, a fixed sidebar navigation, a sticky top header, and a stack of content sections including a live product catalog fetched from a public API. The whole UI must be in **Spanish**, but code, identifiers and comments must be in **English**.

---

## 1. Tech Stack & Constraints

- **Build tool:** Vite 5 (`@vitejs/plugin-react` 4)
- **Framework:** React 19.0.0 + ReactDOM 19.0.0
- **Language:** JavaScript only (`.jsx`), no TypeScript anywhere
- **Icons:** `lucide-react` (v0.460+)
- **Styling:** **CSS Modules** (`*.module.css`) + a single global `src/styles.css` with design tokens. **No Tailwind, no shadcn/ui, no UI libraries.**
- **HTML lang:** `es`, all visible copy in Spanish
- **No backend, no router** — single-page app rendered from `src/App.jsx`

Dependencies (final `package.json`):
```json
{
  "dependencies": {
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "lucide-react": "^0.460.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.3.4",
    "vite": "^5.4.10"
  }
}
```

---

## 2. Folder Structure

```
src/
├── main.jsx                        # ReactDOM root
├── App.jsx                         # renders <MainLayout />
├── styles.css                      # global tokens + base styles
├── assets/
│   └── hero-portrait.jpg
├── app/
│   └── layouts/
│       ├── MainLayout.jsx          # sidebar + header + content shell
│       └── MainLayout.module.css
├── components/
│   ├── AppSidebar.jsx              # custom responsive sidebar
│   └── AppSidebar.module.css
└── features/
    ├── portfolio/   PortfolioSection.{jsx,module.css}   # hero
    ├── skills/      SkillsSection.{jsx,module.css}      # 3-card grid
    ├── projects/    ProjectsSection.{jsx,module.css}    # project cards
    ├── products/    ProductsSection.{jsx,module.css}    # API slider
    ├── about/       AboutSection.{jsx,module.css}
    └── contact/     ContactSection.{jsx,module.css}
```

---

## 3. Design System (`src/styles.css`)

- **Palette:** "Cloud White" — airy SaaS aesthetic, defined in `oklch`
  - `--background: oklch(0.99 0.003 247)`
  - `--foreground: oklch(0.21 0.04 264)`
  - `--primary: oklch(0.62 0.18 258)` (electric blue)
  - `--accent: oklch(0.92 0.04 240)`
  - `--muted-foreground: oklch(0.55 0.035 257)`
  - `--border: oklch(0.92 0.012 247)`
- **Typography (self-hosted via `@font-face` from Google Fonts CDN):**
  - Headings: **Sora** (`--font-heading`)
  - Body: **Manrope** (`--font-sans`)
- **Tokens:**
  - `--radius: 0.875rem`
  - `--gradient-hero`, `--gradient-primary` (135° linear gradients)
  - `--shadow-elegant`, `--shadow-soft`
  - `--transition-smooth: all 0.3s cubic-bezier(0.4,0,0.2,1)`
- **Rule:** components must consume tokens via `var(--…)`. No raw hex / Tailwind classes.

---

## 4. Layout & Navigation

### `MainLayout.jsx`
- Flex shell: **sidebar (left) + main column (right)**.
- **Sticky header** (h: 3.5rem) with:
  - Left: sidebar toggle button + breadcrumb `/ Inicio`
  - Right: GitHub + LinkedIn icon buttons + gradient CTA `Contactar →`
- Translucent header background via `color-mix` + `backdrop-filter: blur(12px)`
- Main `<main>` is a centered column (`max-width: 72rem`) with a vertical grid (`gap: 3–4rem`) stacking sections in this order:
  1. `PortfolioSection` (hero)
  2. `SkillsSection`
  3. `ProjectsSection`
  4. `ProductsSection`
  5. Two-column grid: `AboutSection` + `ContactSection`
  6. Footer `© {year} Portfolio. Hecho con cuidado.`

### `AppSidebar.jsx`
- Fixed 240px wide, slides in/out on mobile via `useState` + `translateX`
- Brand: `Sparkles` icon + name
- Nav items (lucide icons + Spanish labels): Inicio, Proyectos, Productos, Sobre mí, Contacto
- Mobile: hamburger `Menu` toggle and dimmed backdrop

---

## 5. Sections

| Section | Purpose | Key elements |
|---|---|---|
| **Portfolio** (hero) | Intro + CTA | Availability badge with pulsing dot, big headline with gradient word, subtitle, two CTAs (`Ver proyectos`, `Descargar CV`), portrait image with glow halo |
| **Skills** | 3-column responsive card grid | Icons: `Code2`, `Palette`, `Zap`; hover lifts card and inverts icon background to gradient |
| **Projects** | Featured project cards | Image, title, description, tech tags, hover elevation |
| **Products** | API-driven catalog | **See section 6** |
| **About** | Bio + tech stack tags | Hero gradient background, pill tags |
| **Contact** | Call to action | Email button (gradient) + ghost "Agendar llamada" button |

---

## 6. ProductsSection — Live Catalog Slider

- **Data source:** `https://fakestoreapi.com/products?limit=12` (fetch in `useEffect`, abort via `alive` flag)
- **States:** `loading` → `Cargando productos…`, `error` → red message, `ready` → render slider
- **Slider mechanics:**
  - Horizontal `overflow-x: auto` viewport with `scroll-snap-type: x mandatory` and `scroll-behavior: smooth`
  - Scrollbar hidden (`scrollbar-width: none`, `::-webkit-scrollbar { display:none }`)
  - Track: `display: grid; grid-auto-flow: column; gap: 1rem`
  - `grid-auto-columns`: **78% mobile → 46% ≥640px → 30% ≥1024px**
  - Each card: `scroll-snap-align: start`
  - Prev/Next buttons (`ChevronLeft` / `ChevronRight`) call `el.scrollBy({ left: ±(cardWidth+16), behavior:'smooth' })`
- **Card anatomy:**
  - Image area: `aspect-ratio: 4/3`, padded, `var(--gradient-hero)` background, `<img>` with `object-fit: contain` and `mix-blend-mode: multiply`
  - Body: uppercase `category` micro-label, 2-line clamped `title`, 2-line clamped `description`
  - Footer row: gradient-text `price` (`$${price.toFixed(2)}`) + rating pill with `Star` icon (`{rate} ({count})`)
  - Hover: `translateY(-4px)` + `--shadow-elegant`

JSON contract consumed:
```json
{ "id": 1, "title": "...", "price": 109.95, "description": "...",
  "category": "men's clothing", "image": "https://...png",
  "rating": { "rate": 3.9, "count": 120 } }
```

---

## 7. Quality Bar

- Mobile-first responsive (breakpoints: 640 / 768 / 1024 px)
- All interactive elements show hover/focus feedback via `--transition-smooth`
- Images: `loading="lazy"`, descriptive `alt` text
- Accessibility: semantic landmarks (`header`, `main`, `nav`, `footer`, `section` with `id`), `aria-label` on icon-only buttons
- No console errors, no unused imports, no TypeScript files
- Strictly Spanish copy in the UI; English identifiers in code

---

## 8. Deliverable

A ready-to-run project where `npm install && npm run dev` boots the portfolio at `http://localhost:5173` showing all sections, with the products slider fetching live data from `fakestoreapi.com`.
