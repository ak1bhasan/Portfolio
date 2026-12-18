# Md. Masudul Hasan Akib: Personal Portfolio

Source code for the personal portfolio website of **Md. Masudul Hasan Akib**, a Computer Science and Engineering undergraduate at [Metropolitan University](https://metrouni.edu.bd/) (Sylhet, Bangladesh) and Undergraduate Research Assistant at DeepNet Lab.

Built as a fast, zero-backend static single-page application using **React 19**, **TypeScript**, **Vite 7**, and **Tailwind CSS 4**, with self-hosted variable typography (**Newsreader** and **Inter**) and minimal runtime dependencies.

[Live Portfolio](https://ak1bhasan.vercel.app) · [LinkedIn](https://www.linkedin.com/in/ak1bhasan/) · [GitHub](https://github.com/ak1bhasan) · [Email](mailto:akibhasan011@gmail.com)

---

## Sections and Features

- **Hero and Mathematical Surface Canvas**: Full-bleed hero with a continuously animated 2D canvas wireframe (`src/components/ui/SurfaceCanvas.tsx`) that automatically pauses when scrolled out of view, when the browser tab is hidden, or during active scroll bursts, and resumes smoothly from its exact phase.
- **Selected Projects & Case Studies**: Three-tier showcase featuring full-width alternating previews for **ZenFlow** and **CompileCraft** with dedicated case study pages (`/projects/zenflow`, `/projects/compilecraft`), a 2x2 grid for AI & ML projects, an expandable **More projects** accordion, smooth sliding filters, FLIP card transitions, and an accessible image lightbox (`src/components/ui/ImageLightbox.tsx`).
- **Research & Experiments**: Overview of ongoing undergraduate computer vision research on wheat plant disease classification at [DeepNet Lab](https://deepnetlab.com/), linked to a dedicated research overview page (`/research/wheat-disease-classification`) with a responsive SVG methodology diagram and official researcher profile links.
- **Light, Dark, and System Themes**: Semantic CSS variable theme system (`src/hooks/useTheme.ts`) with a navbar sun/moon toggle, `localStorage` persistence, live `prefers-color-scheme` support, and a synchronous anti-flash boot script in `index.html`.
- **About, Education, Skills, and Honors**: Structured academic timeline, categorized technical skills, honors and expandable workshops/training records, and competitive programming profiles (Codeforces, AtCoder, CodeChef, LeetCode).
- **Resume Section and LaTeX Source**: Dedicated `#resume` section linked to a centralized Google Drive PDF URL in `src/data/profile.ts`, alongside the one-page LaTeX resume source in `resume/akib-resume.tex`.
- **Zero-Backend Contact Form**: Three-field inquiry form (**Name**, **Email**, **Message**) that validates required fields client-side (rejecting whitespace-only input while preserving any non-empty contact input), opens a prefilled **Gmail compose** tab, provides a **Use email app** (`mailto:`) fallback, and offers a one-click copy fallback for long messages.
- **Navigation and Motion**: Sticky header with active-section tracking, shared sliding indicator (`src/hooks/useSlidingIndicator.ts`), smooth anchored scrolling (`src/lib/smoothScroll.ts`), one-time scroll reveals (`src/hooks/useReveal.ts`), full keyboard support, and `prefers-reduced-motion` awareness.

## Tech Stack

| Layer | Tools |
| --- | --- |
| Framework | React 19, TypeScript 5.8 |
| Build & Styling | Vite 7, Tailwind CSS 4, modular CSS (`src/styles/`) |
| Typography & Icons | `@fontsource-variable/newsreader`, `@fontsource-variable/inter`, `lucide-react` |
| Quality & Testing | ESLint (`typescript-eslint`, `jsx-a11y`, `react-hooks`), Node test runner (`scripts/test-contact.mjs`) |
| Resume | LaTeX (`resume/akib-resume.tex`, compiled with Tectonic / XeLaTeX) |

## Project Structure

```text
Portfolio/
├── public/
│   ├── images/
│   │   ├── profile/          # Hero portrait (WebP)
│   │   ├── projects/         # Project screenshots (WebP)
│   │   └── wheat-pipeline.svg
│   ├── licenses/             # Font and runtime license notices
│   ├── robots.txt
│   └── sitemap.xml
├── resume/
│   ├── akib-resume.tex       # Single-page LaTeX resume source
│   ├── akib-headshot.jpg     # Studio headshot used in the resume
│   └── Md_Masudul_Hasan_Akib_Resume.pdf
├── scripts/
│   └── test-contact.mjs      # Unit tests for contact validation & compose URLs
├── src/
│   ├── components/
│   │   ├── layout/           # Navbar (with theme toggle) and Footer
│   │   ├── pages/            # Dedicated CaseStudyPage and ResearchOverviewPage
│   │   ├── sections/         # Homepage sections (Hero, Projects, Research, About, Resume, Contact, etc.)
│   │   └── ui/               # Reusable UI and diagrams (SurfaceCanvas, FeaturedProjectShowcase, ResearchPipelineDiagram, ImageLightbox, etc.)
│   ├── data/                 # Typed portfolio, case study, and research content
│   ├── hooks/                # Custom React hooks (useTheme, useReveal, useSlidingIndicator)
│   ├── lib/                  # Client router, contact validation, and smooth scrolling
│   ├── styles/               # Section and page stylesheets
│   ├── types/                # Shared TypeScript interfaces
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── vercel.json               # SPA rewrites for /projects/* and /research/*
└── vite.config.ts            # Includes production resume placeholder safeguard
```

## Getting Started

Requires **Node.js 22.12+** and **npm** (verified on Node.js 24.24.0). No API keys, environment variables, or external services are required.

```bash
git clone https://github.com/ak1bhasan/Portfolio.git
cd Portfolio
npm ci
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

## Scripts and Verification

```bash
npm run lint                         # Run ESLint across the codebase
npm run typecheck                    # Run strict TypeScript project checks
node --test scripts/test-contact.mjs # Run contact validation & URL builder tests
npm run build                        # Typecheck and build production bundle into dist/
npm run preview                      # Preview the production build locally
```

To enforce that no temporary placeholder resume URL is present during CI or release builds:

```bash
REQUIRE_FINAL_RESUME=true npm run build
```

## Updating Content

All portfolio data is separated from presentation under `src/data/`:

| Content | Location |
| --- | --- |
| Name, email, social links, portrait, and `resumeUrl` | `src/data/profile.ts` |
| Projects, categories, screenshots, and live/repo links | `src/data/projects.ts` |
| Education, research experience, honors, and skills | `src/data/education.ts`, `experience.ts`, `achievements.ts`, `skills.ts` |
| Competitive programming handles and URLs | `src/data/competitiveProgramming.ts` |
| Section copy and layout | `src/components/` and `src/styles/` |
| Page metadata, Open Graph tags, and structured data | `index.html` |

### Updating the Resume

1. Edit `resume/akib-resume.tex` and recompile the PDF.
2. Upload the updated PDF to Google Drive (or use **Manage versions -> Upload new version** on the existing Drive file to keep the same URL) with **Anyone with the link (Viewer)** enabled.
3. If the sharing link changes, update `resumeUrl` in `src/data/profile.ts` and keep `resumeIsPlaceholder: false`.

## Deployment

This project outputs a fully static bundle in `dist/` and requires no backend:

- **Vercel / Netlify / Root GitHub Pages (`username.github.io`)**: Build with `npm run build` and deploy `dist/` at the site root.
- **Subpath GitHub Pages (`username.github.io/Portfolio/`)**: Set `base: '/Portfolio/'` in `vite.config.ts` and update root-relative `/images/...` paths before building.

## Licenses

Third-party font and library license notices are included in `public/licenses/`.
