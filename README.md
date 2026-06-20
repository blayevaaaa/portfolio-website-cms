# Portfolio Website with Admin Panel

A fully responsive personal portfolio website built with **React**, **Bootstrap**, **SCSS**, and **Context API**, featuring a public-facing portfolio, blog, contact form, CV page, and a complete admin panel for content management.

---

## 🚀 Features

### Public Website (7 Pages)

| Route       | Description                                                                                                |
| ----------- | ---------------------------------------------------------------------------------------------------------- |
| `/`         | Home page with hero section, about preview, 3 featured projects, and call-to-action buttons                |
| `/about`    | Biography, profile photo, background information, and CV download link                                     |
| `/projects` | Project gallery with lazy-loaded images, fade-in animations, and custom lightbox (previous / next / close) |
| `/skills`   | Skill cards with visual progress bars (0–100%)                                                             |
| `/blog`     | Blog post listing page                                                                                     |
| `/blog/:id` | Individual blog post page                                                                                  |
| `/contact`  | Contact form with client-side validation                                                                   |
| `/cv`       | Print-friendly resume page with optimized print styling                                                    |

---

## 🛠 Admin Panel (`/admin`)

No authentication required.

### Dashboard

* Overview of all content
* Quick navigation to management pages
* Item counts for projects, blog posts, skills, and messages

### Content Management

#### Projects

* Create projects
* Edit projects
* Delete projects

#### Blog Posts

* Create blog posts
* Edit blog posts
* Delete blog posts

#### Skills

* Add skills
* Edit skill levels
* Delete skills

#### Messages

* View contact form submissions
* Delete messages

---

## 📦 Data Layer

A single `AppContext` manages application state:

* Projects
* Blog posts
* Skills
* Contact messages
* Theme preferences

### Initial Data

On first load, data is seeded from:

```text
src/data/defaultData.js
```

Includes:

* 5 sample projects
* 3 sample blog posts
* 8 sample skills

### Persistence

All CRUD operations:

* Update React state instantly
* Sync to `localStorage` immediately
* Persist between page refreshes

---

## 🎨 UI & UX Features

### Dark / Light Mode

* Toggle available in navbar
* Theme stored in Context API and `localStorage`
* Applied before first paint using an inline script in `index.html`
* Prevents theme flashing

### Scroll Animations

* Powered by `IntersectionObserver`
* Reusable `.scroll-reveal` animation classes

### Skeleton Loading States

Pages include shimmer loaders:

* Projects
* Blog
* Skills

Loading delay: approximately **650–750ms**

### Responsive Design

* Bootstrap grid system
* Custom breakpoints
* Mobile hamburger navigation menu

### Accessibility & SEO

* Semantic HTML structure
* One `<h1>` per page
* Dynamic `document.title` per route
* Improved accessibility and search engine friendliness

---

## 📂 Project Structure

```text
src/
├── components/
│   ├── Navbar
│   ├── Footer
│   ├── ProjectCard
│   ├── BlogCard
│   ├── SkillItem
│   ├── Lightbox
│   ├── Skeleton
│   └── AdminLayout
│
├── pages/
│   ├── Public Pages
│   └── admin/
│
├── context/
│   └── AppContext.jsx
│
├── data/
│   └── defaultData.js
│
├── hooks/
│   ├── usePageTitle
│   ├── useScrollReveal
│   └── useSkeletonDelay
│
├── styles/
│   ├── _variables.scss
│   ├── _components.scss
│   ├── _pages.scss
│   ├── _admin.scss
│   ├── _print.scss
│   └── ...
│
└── utils/
    └── validators.js
```

---

## 🎬 Demo Presentation Flow

### 1. Explore the Public Website

* Navigate through the site
* Toggle dark/light mode
* Open project images in the custom lightbox

### 2. Submit a Contact Form

* Trigger validation errors
* Submit a valid form successfully

### 3. View Messages in Admin Panel

* Navigate to `/admin/messages`
* Confirm the new submission appears instantly

### 4. Manage Projects

* Add a new project
* Edit an existing project
* Return to `/projects`
* Observe real-time updates

### 5. Demonstrate CV Printing

* Open `/cv`
* Use **Print** or **Save as PDF**
* Show the optimized print layout

---

## 📝 Sample Content

The demo content uses the designer identity:

**Aysel Balayeva**

You can customize the portfolio owner by editing:

```text
src/data/defaultData.js
```

---

## Deploying to Vercel

1. Push the project to GitHub.
2. Import the repo in Vercel.
3. Use `npm run build` as the build command.
4. Keep the output directory as `dist`.
5. Deploy with the included `vercel.json` rewrite so client-side routes work.

and updating the page content accordingly.

---

## 🏗 Tech Stack

* React
* React Router
* Context API
* Bootstrap 5
* SCSS
* Local Storage
* Intersection Observer API

---

## ✅ Key Highlights

* Fully responsive portfolio website
* Complete admin panel with CRUD operations
* Dark/light theme support
* Blog system
* Contact form with validation
* Project gallery with custom lightbox
* Local storage persistence
* Print-friendly CV page
* Clean architecture and reusable components
