# Project Optimization Summary

Here is a concise summary of the solutions and optimizations we implemented for your project, organized by topic:

---

## 🛠️ Summary of Implementations

### 1. Strapi Database & Seed Fixes
* **i18n & Single Types:** Resolved the startup crash caused by the `i18n` plugin middleware on Single Types by switching from `strapi.entityService` to the lower-level `strapi.db.query` for existence checks.
* **Database Query Optimization:** Migrated Collection Type seeding to `strapi.entityService.create` to ensure lifecycles, publication dates (`publishedAt`), and `locale` fields are handled correctly by Strapi's core engine.
* **Data Seeding Structure:** Fixed the `about-me.json` structure from an array `[]` to a flat object `{}` to strictly comply with Strapi's Single Type constraints.

### 2. Frontend React Component Fixes
* **Missing Returns:** Fixed a common JavaScript bug by adding an explicit `return` inside the `projects.map()` function to allow the layout grid to render properly.
* **CSS Modules Interpolation:** Corrected class string literals (e.g., `"styles.spanWide"`) to proper template literals (`${styles.spanWide}`) so dynamic CSS classes evaluate correctly.

### 3. CSS Layout & Symmetry
* **Aspect Ratio Locking:** Implemented `aspect-ratio: 4 / 3` and `object-fit: contain` on product image containers to ensure all images stay identical in size, regardless of their native orientation.
* **Text Truncation & Line Clamping:** Forced the `.name` and `.desc` containers to exact minimum and maximum heights using font `line-height` multipliers (`min-height` / `max-height` in `em`), ensuring unified, un-broken horizontal card alignments.
* **Gradient Text Backing:** Added `-webkit-text-fill-color: transparent` to fix a cross-browser rendering bug where text elements with gradient backgrounds would disappear on WebKit browsers (Chrome, Safari, Edge).

### 4. Axios Centralization & Error Handling
* **Multi-Instance Architecture:** Isolated your primary API (Strapi) from external endpoints by creating and exporting a dedicated `axiosInstanceProducts` for *FakeStoreAPI*.
* **Memory Leak Prevention:** Integrated the native `AbortController` signal into the component's `useEffect` to safely cancel pending HTTP requests when the component unmounts.
* **Friendly Error Interceptors:** Augmented the global Axios error objects with a custom `.friendlyMessage` property, enabling cleaner, UI-ready error messages during mapping failures without mutating native JavaScript prototypes.

### 5. Dockerfile COPY Command Syntax Error
* **Issue:** The build failed at `COPY strapi ./strapi 2>/dev/null || true` because Docker does not interpret shell commands (like redirection or logical ORs) natively inside `COPY`.
* **Fix:** Replaced the non-standard shell trick with proper wildcards (`COPY strapi* ./strapi/`), which natively tells Docker to skip the copy operation gracefully if the source directory does not exist.

### 6. Missing Non-Interactive Mode (`npm run build` Hang)
* **Issue:** The build process froze because Strapi prompted an interactive `(Y/n)` question regarding production keys in a headless Docker environment.
* **Fix:** Injected temporary build-time arguments (`ARG`) and forced non-interactive execution by setting `ENV CI=true` right before executing `npm run build`.

### 7. API Directory Structure & Schema Export Errors
* **Issue:** The server crashed with an invalid structure error (`this field has unspecified keys: about-me`) due to an incorrectly wrapped custom API export inside `src/api/about-me/index.js`.
* **Fix:** Flattened the module exports configuration so that core controllers, services, and routes sit directly at the root of `module.exports` according to Strapi v4 standard conventions.

### 8. Database Connection Refused & Script Syntax Errors
* **Issue:** Strapi crashed because it fell back to an unconfigured SQLite setup instead of connecting to MySQL. Additionally, the MySQL container failed to start because the `mysql-init` SQL initialization script used deprecated MySQL 5.7 syntax (`IDENTIFIED BY`) on a MySQL 8.0 image.
* **Fix:** Fixed the database initialization script using correct MySQL 8.0 commands (`CREATE USER` and `GRANT` split into independent lines), updated `config/database.js` to securely map environment variables, and cleared corrupted Docker volumes via `docker compose down -v`.

### 9. Missing Database Drivers & Local Volume Overwrites
* **Issue:** Knex threw a `Cannot find module 'mysql'` error even though `mysql2` was defined in the `package.json`. This happened because an incomplete `.dockerignore` file allowed local dev directories to overwrite the container's installed node modules.
* **Fix:** Created a robust `.dockerignore` file to exclude `node_modules`, `.cache`, and build directories, and forced a clean installation using `docker compose up --build --force-recreate`.

### 10. Misconfigured Strapi Security & Secret Validations
* **Issue:** The server repeatedly failed to boot due to missing `APP_KEYS` validation errors in `middlewares.js` and a `Missing auth.secret` error. Strapi v4 looks for these variables in explicitly structured configurations.
* **Fix:** Corrected a typo (`stapi` instead of `strapi`) inside `config/middlewares.js`. Then, updated `config/server.js` to properly map `env.array('APP_KEYS')` and created a standalone `config/admin.js` file to safely expose the `ADMIN_JWT_SECRET` to the Admin panel.