# Md. Masudul Hasan Akib

Personal portfolio built with React 19, TypeScript, Vite 7 and Tailwind CSS 4. It is a static site with one page and section links.

## Run the site

Use Node.js 22.12 or newer and npm. The build was checked on Node.js 24.24.0. Open a terminal inside the Portfolio directory, where this file and `package.json` are located.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite, usually http://localhost:5173. Stop the server with Ctrl+C. The first installation needs internet access. You do not need an account, API key or database.

## Check and build

```sh
npm run lint
npm run typecheck
npm run build
npm run preview
```

The preview command serves the production build, usually at http://localhost:4173. For static hosting (GitHub Pages or Vercel), serve the **contents of `dist/`** at the site root with no backend required. Run the build again after changing the source. A subdirectory deployment requires adjusting the base URL and public image paths first.

## Update the content

| Change | File |
| --- | --- |
| Name, photograph, email, GitHub, LinkedIn or resume link | `src/data/profile.ts` |
| Projects, demo links, image descriptions and study notebooks | `src/data/projects.ts` |
| Degree, research role, awards, courses and tools | `src/data/education.ts`, `experience.ts`, `achievements.ts`, `skills.ts` |
| Online judge profiles and handles | `src/data/competitiveProgramming.ts` |
| Introduction, biography and research summary | `src/components/Hero.tsx`, `About.tsx`, `Research.tsx` |
| Resume section and styling | `src/components/Resume.tsx` and `src/styles/resume.css` |
| Metadata, social descriptions and fallback contact | `index.html` |
| Fonts, colors, layout and section styles | `src/index.css` and `src/styles/` |
| Navigation order, current section and mobile menu | `src/App.tsx` and `src/components/Navbar.tsx` |
| Image lightbox, project filters and links | `src/components/ImageLightbox.tsx`, `Projects.tsx`, `ProjectLinks.tsx`, `ZenFlowShowcase.tsx` |
| Contact form, validation, social links and footer | `src/components/Contact.tsx`, `src/lib/contactValidation.ts`, `Links.tsx`, `Footer.tsx` |

The original portrait and eight project images are in `public/images/`. The animated hero background is rendered on a 2D canvas by `src/components/SurfaceCanvas.tsx` and illustrates a mathematical surface without experimental data. The research section includes a conceptual pipeline SVG at `public/images/wheat-pipeline.svg`. The small monogram also supplies the page icon. Font and runtime license notices are under `public/licenses/`.

## Resume link

The Resume section (`#resume`) reads its destination from the centralized configuration in `src/data/profile.ts` (`resumeUrl` and `resumeIsPlaceholder`). To update the resume in the future, upload the new PDF to Google Drive with viewer link sharing enabled, update `resumeUrl` in `src/data/profile.ts`, keep `resumeIsPlaceholder: false`, and rebuild.

`vite.config.ts` includes a production build safeguard that prints a `[RESUME PLACEHOLDER WARNING]` banner (and fails the build when `REQUIRE_FINAL_RESUME=true`) if `resumeIsPlaceholder` is ever set to `true` or `resumeUrl` points to a placeholder link.

## How contact works

The email address is public on the page with a one-click copy button and direct `mailto:` link. Visitors can also fill in the three-field contact form (Name, Email and Message) and click **Continue to Gmail** to open a prefilled Gmail compose tab, or use **Use email app** for their default mail client.

All three fields are required and validated in `src/lib/contactValidation.ts` (including rejecting whitespace-only inputs while accepting any non-empty Email input and preserving it in the message signature). No API keys, backend services, or analytics are required. For long messages that exceed standard URL lengths, a **copy complete message** option is shown automatically.

## Content and maintenance

The profile, education and activities follow the supplied portfolio. Wheat disease classification is ongoing. The GitHub project READMEs document implementation details and demos, including [ZenFlow](https://github.com/ak1bhasan/ZenFlow), [sentiment analysis](https://github.com/ak1bhasan/amazon-review-sentiment-analysis), [the film recommender](https://github.com/ak1bhasan/Movie-Recommender-System), [AI Study Assistant](https://github.com/ak1bhasan/AI_Study_Assistant) and [AI Code Debugger](https://github.com/ak1bhasan/AI_Code_Debugger_App).

Before public release, verify that the Google Drive resume link in `src/data/profile.ts` is publicly viewable and review time-sensitive entries such as the expected graduation date, the lab role, scholarship and team selection. The demo hosts and profile services control their own availability. Verify the destination again if you change any handle.
