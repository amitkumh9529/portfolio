# Amit Halder — Developer Portfolio Website

A dark midnight-blue retro developer portfolio for **Amit Halder** (AI & Backend Developer, M.Sc. Mathematics, SVNIT '25), built as a self-contained `index.html` with inline CSS, zero-dependency vanilla JavaScript, and automated GitHub Pages deployment via Vite and GitHub Actions.

**Live Site (GitHub Pages):** `https://amitkumh9529.github.io/portfolio/`

---

## Features

- **Dark Midnight-Blue Aesthetic:** Deep navy-dark canvas (`#060913`) with cool sky-blue accents (`#38bdf8`), subtle scanline overlay, `VT323` display headings, and `IBM Plex Mono` body typography.
- **Ambient Snowfall Particles:** Full-viewport HTML5 `<canvas>` snowfall effect with multi-depth icy white/blue flakes, wind sway, DPR scaling, and automatic pause under `prefers-reduced-motion`.
- **Pixel-Dust Portrait Canvas:** Renders a local portrait image (`public/assets/aistudio/amit_photo_7739cf7f.png`) with multi-path fallback (`./assets/...` and `./public/assets/...`), a smooth particle-dissolve fade-in, soft radial edge vignette, and cool blue dust specks.
- **Live Auto-Synced Resume:** Embedded `#resume` section that reads directly from the portfolio DOM (summary, skills, projects, education, and contact links) so any code edit updates the live resume, complete with Paper/Dark toggle, plain-text copy, and single-page `@media print` PDF export.
- **Interactive Vanilla JS Controls:**
  - Role typing animation in the hero section.
  - Multi-category project filter (`All`, `AI & Agents`, `RAG & Vision`, `Backend`) with live result counter.
  - Native `<dialog>` modal (`Inspect Spec`) for viewing project architecture and tech stack details.
  - One-click **Copy Email** button with `aria-live` status feedback.
- **Accessibility & Reduced Motion:** Includes a keyboard skip link, `focus-visible` outlines, ARIA `progressbar` / `dialog` / `status` attributes, and `@media (prefers-reduced-motion: reduce)` support.

---

## Featured Projects

| # | Project | Focus | Repository |
| --- | --- | --- | --- |
| 01 | **DocuMind** | FastAPI enterprise RAG assistant with LangGraph guardrails, Cohere, Pinecone ACL search, S3 & AWS CI/CD | [amitkumh9529/Docmind-RAG](https://github.com/amitkumh9529/Docmind-RAG) |
| 02 | **Kora AI** | 5-tier microservices AI workspace with 8-agent LangGraph routing, Qdrant RAG & Redis rate limiting | [amitkumh9529/KORAAI](https://github.com/amitkumh9529/KORAAI) |
| 03 | **Veloce AI** | Agentic workspace automating Gmail, Calendar & Instagram via an 8-tool stdio MCP server & HITL interrupts | [amitkumh9529/Agentic-Automate-AI-Project](https://github.com/amitkumh9529/Agentic-Automate-AI-Project) |
| 04 | **StockOut-Detector** | YOLO11n retail shelf void detection (`0.7273 mAP@50`, `~29.7 FPS`), ROI zones, N-frame alert persistence & Streamlit UI | [amitkumh9529/StockOut-Detector](https://github.com/amitkumh9529/StockOut-Detector) |
| 05 | **REXAI** | Multi-tenant voice AI assistant builder & embeddable `<script>` widget with Gemini & Web Speech API | [amitkumh9529/RexAI](https://github.com/amitkumh9529/RexAI) |

---

## Repository Structure

```text
.
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions workflow for GitHub Pages
├── public/
│   └── assets/
│       └── aistudio/
│           └── amit_photo_7739cf7f.png
├── src/                        # Vite entry files
├── index.html                  # Self-contained single-file portfolio (HTML, CSS, JS)
├── package.json                # Scripts and Vite configuration dependencies
├── portfolio.test.ts           # Node.js test suite for structure, DOM behavior, and canvas safety
├── tsconfig.json               # TypeScript configuration
└── vite.config.ts              # Vite config (relative base './' for GitHub Pages)
```

---

## Local Development

**Prerequisites:** Node.js v22+ (for running `portfolio.test.ts` natively with `node --test`).

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the local dev server** (runs on `http://localhost:3000`):
   ```bash
   npm run dev
   ```

3. **Build & preview the production bundle:**
   ```bash
   npm run build
   npm run preview
   ```

---

## Running Tests

Run the portfolio test suite with Node's built-in test runner:

```bash
node --test portfolio.test.ts
```

This verifies:
- Single-file structure (`<style>`, `<script>`, Google Fonts, no external `/src/` script tags)
- Semantic landmarks, accessibility attributes, portrait `data-src`, and all 5 project links
- Inline JavaScript execution (category filtering, `<dialog>` open/close, and copy email handler)
- Safe fallback handling when portrait image loading fails

---

## Deployment (GitHub Pages)

This repository includes [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) for automated deployment:

1. Push your changes to the `main` branch:
   ```bash
   git add .
   git commit -m "Update portfolio and deploy to GitHub Pages"
   git push origin main
   ```
2. On GitHub, go to **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**.
3. Once the workflow completes, the site will be live at `https://amitkumh9529.github.io/portfolio/`.

---

## Contact

- **Email:** [amith3169@gmail.com](mailto:amith3169@gmail.com)
- **GitHub:** [github.com/amitkumh9529](https://github.com/amitkumh9529)
- **LinkedIn:** [linkedin.com/in/amit-halder-8b2179197](https://www.linkedin.com/in/amit-halder-8b2179197/)
