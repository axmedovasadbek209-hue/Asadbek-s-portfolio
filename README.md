# Asadbek — Portfolio

A single-page portfolio built with **React + Vite + Tailwind CSS v4 + React Router**, matching the provided design (colors, typography, layout).

## Structure
```
src/
  components/   Navbar, Hero, About, Skills, Projects, Experience, Contact, Footer, BrandIcons
  data/data.js  All editable content: nav links, tech stack, projects, timeline, services, testimonials, contact info
  hooks/useActiveSection.js  Scroll-spy hook that highlights the active nav item
  App.jsx       Routes + page layout
  main.jsx      React Router (BrowserRouter) entry point
  index.css     Tailwind import + design tokens (colors, font) matching the mockup
```

## How navigation works
- The navbar links (Home, About, Skills, Projects, Experience, Contact) each scroll smoothly to their matching `<section id="...">`.
- The URL hash updates too (e.g. `/#about`), so reloading or sharing a link jumps straight to that section.
- While scrolling, an `IntersectionObserver` (see `src/hooks/useActiveSection.js`) detects which section is in view and highlights the matching nav item automatically — this is the small dot under the active link.

## Run it locally
```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build -> dist/
npm run preview   # preview the production build
```

## Editing content
Everything text-based (projects, tech stack, timeline, services, testimonial, contact links) lives in `src/data/data.js` — edit there instead of hunting through components.

## Notes
- The GitHub and Instagram icons are custom inline SVGs (`src/components/BrandIcons.jsx`) since the installed icon library dropped brand glyphs.
- The hero portrait and "About" workspace photo are stylized placeholders (gradient circle / code-snippet card) since no real photos were provided — swap in your own image inside `Hero.jsx` and `About.jsx` (an `<img>` tag works fine in place of the placeholder `div`).
- Update `src/data/data.js -> contactInfo.email` — a placeholder email is currently set there; replace it with your real one.
