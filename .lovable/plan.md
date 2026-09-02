# Aadesh — Premium Interior Design Studio Website

A luxury, image-led studio site with real WebGL 3D in key moments and cinematic scroll animation everywhere else. Palette: white, black, charcoal, warm beige/brown shades, subtle bronze accent. Editorial typography, generous whitespace, no clutter.

One note on the stack: this project builds on React + TanStack Start (Vite), not Next.js. It is the same React ecosystem, supports server rendering, SEO metadata and fast image delivery, and runs Three.js and GSAP identically — so every requirement below is fully deliverable.

## Pages

- `/` — full single-scroll experience (hero → about → father → legacy → services → philosophy → process → portfolio preview → achievements → testimonials → gallery → contact)
- `/projects` — full portfolio grid with category filters
- `/projects/$slug` — case study pages (Concept → Planning → Materials → Execution → Final Result)

## Sections and their animation/3D treatment

1. **Loader** — minimal monogram wipe, single elegant reveal, no spinner.
2. **Hero** — WebGL: a slowly drifting 3D interior scene (depth-layered plane with displacement + parallax on cursor), portrait of Aadesh masked into the composition, name/title/tagline revealed with staggered clip-path lines. Two CTAs: primary "Explore Our Work", ghost "Start Your Project".
3. **About Me** — pinned split scroll: portrait scales/parallaxes while qualifications, philosophy, approach, strengths and journey reveal in sequence.
4. **Father's Profile** — mirrored composition, portrait with bronze frame reveal, experience/role/achievements/vision as an animated indexed list.
5. **Legacy (Father & Son)** — both portraits in a 3D-transformed diptych that converges on scroll; "Experience × Vision × Design" typography scrubbing across.
6. **Services** — 12 services in an interactive list; hovering a row swaps a large preview image with a 3D tilt card.
7. **Design Philosophy** — full-bleed statement over graded imagery, word-by-word scrub reveal.
8. **Our Process** — 6 steps as a horizontal pinned scroll (containerAnimation), each step a numbered panel with its own reveal.
9. **3D Room Showcase** — a real Three.js orbitable interior/material scene: drag to rotate, click material swatches (oak, walnut, marble, brass) to change the model finish live. This is the "experience the space" moment.
10. **Portfolio** — large image grid, category filter, hover reveals project name/location/type, image mask reveals on scroll, per-card 3D tilt.
11. **Case study pages** — pinned stage-by-stage narrative, before/after slider, material palette strip, image gallery.
12. **Achievements** — animated counters (years, projects, clients, awards) with hairline rules, restrained.
13. **Testimonials** — slow editorial carousel with client name, project, optional photo.
14. **Gallery** — masonry with smooth lightbox, categories for interiors, details, materials, site work, team.
15. **Contact** — full form (name, phone, email, project type, location, size, budget, message), plus phone, email, office address, Instagram, WhatsApp, Google Maps embed. Submissions handled client-side into a mailto/WhatsApp handoff unless you want a database later.

## Technical section

- **GSAP + ScrollTrigger** for all scroll work: pinning, scrub, batch reveals, horizontal process scroll, parallax. Lenis for smooth scrolling.
- **Three.js via react-three-fiber + drei** for the hero depth scene and the orbitable material showcase, lazy-loaded client-side only (`ClientOnly` + dynamic import) so SSR and initial load stay fast.
- Design tokens in `src/styles.css` (oklch): ink black, paper white, warm beige, charcoal, bronze accent, plus radius/shadow/gradient tokens. No hardcoded color classes.
- Type: an editorial serif display paired with a refined grotesk, loaded via `<link>` in `__root.tsx`.
- Imagery: AI-generated portraits (Aadesh, father, together) and a full set of interior/project/gallery images stored in `src/assets`, imported as ES modules for hashing and optimization.
- SEO: unique `head()` per route with title, description, og/twitter tags, JSON-LD for LocalBusiness + individual projects, alt text everywhere, semantic headings, lazy loading below the fold.
- Motion respects `prefers-reduced-motion`; ScrollTriggers cleaned up via `useGSAP`.
- Responsive from 360px up; heavy WebGL scenes degrade to static art-directed images on small/low-power devices.

## Build order

1. Design tokens, typography, layout shell, loader
2. Image generation (portraits, hero, projects, gallery)
3. Hero + WebGL depth scene
4. About, Father, Legacy
5. Services, Philosophy, Process (horizontal pin)
6. 3D material showcase
7. Portfolio + case study pages
8. Achievements, Testimonials, Gallery
9. Contact + SEO pass + mobile QA
