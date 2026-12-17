<p align="right">
  <strong>English</strong> · <a href="./README.zh-CN.md">简体中文</a>
</p>

<p align="center">
  <img src="./assets/readme/hero.svg" width="100%" alt="DevAtlas: 12 software engineering domains, 120 animated hairline mechanism diagrams, and verified references">
</p>

<p align="center">
  <a href="https://vintlin.com/dev-atlas/"><img src="https://img.shields.io/badge/live-vintlin.com%2Fdev--atlas-2563EB?style=flat-square" alt="Live Demo"></a>
  <img src="https://img.shields.io/badge/Principles-120-0F172A?style=flat-square" alt="120 Software Engineering Principles">
  <img src="https://img.shields.io/badge/React-19-646CFF?style=flat-square" alt="React 19">
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-059669?style=flat-square" alt="MIT License"></a>
</p>

**DevAtlas** is an interactive visual field guide to **120 core software engineering principles** across 12 domains—from architecture decoupling, databases, and caching to resilience, security, observability, and AI-assisted coding. Explore it live at **[vintlin.com/dev-atlas](https://vintlin.com/dev-atlas/)**.

## Showcase

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/readme/preview-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="./assets/readme/preview-light.png" />
    <img src="./assets/readme/preview-light.png" width="100%" alt="DevAtlas main grid showing category filters, instant search, and animated hairline principle cards">
  </picture>
</p>

<p align="center">
  <img src="./assets/readme/modal-preview.png" width="100%" alt="DevAtlas principle detail modal displaying an enlarged animated Circuit Breaker diagram, core mechanism, good vs bad examples, and verified references">
</p>

## Features

- **12 Domains × 10 Principles (120 Total)**: Covers Architecture, Design Patterns, API Contracts, Databases, High-Concurrency Caching, Frontend Engineering, Reliability, Security, Testing, Observability, Git & Delivery, and AI Coding Context Control.
- **120 Bespoke Animated Hairline Diagrams**: Every card renders a dedicated mechanism illustration (e.g., Token Bucket refill, Circuit Breaker tripping, Leftmost Prefix index scan, Distributed Tracing spans) that adapts to Light and Dark themes.
- **Smooth Scrolling & Reduced-Motion Support**: Cards pause SVG animations automatically via `IntersectionObserver` when scrolled off-screen or when the browser tab is hidden, and honor `prefers-reduced-motion`.
- **Fast Multi-Keyword Search & Category Filtering**: Press `/` to search across Chinese titles, English original names, taglines, and technical keywords, or filter by any of the 12 engineering categories.
- **Accessible Detail Modal & Shareable Links**: Click any card to inspect the enlarged diagram, core mechanism, good-vs-bad comparisons, common pitfalls, and clickable verified references—with `←` / `→` keyboard navigation, `Esc` dismissal, and URL hash sharing (`#circuit-breaker`).

## Quick Start

Install dependencies and launch the local Vite dev server:

```bash
npm install
npm run dev
```

Run strict type checking, data completeness & UI tests, and production build:

```bash
npm run check
npm test
npm run build
```

## Architecture & Docs

DevAtlas is a zero-backend static web app configured with `base: "/dev-atlas/"` for GitHub Pages subpath hosting (`https://vintlin.com/dev-atlas/`).

- **Stack**: React 19, TypeScript 5.8, Vite 6, Tailwind CSS v4, `@base-ui/react`, `lucide-react`, self-hosted `Inter Variable` + `DM Mono`, and Vitest.
- **Research Archive**: Every principle's references and engineering takeaways are documented in [`docs/research/INDEX.md`](./docs/research/INDEX.md) across 12 category markdown files (`docs/research/01-architecture.md` through `12-ai-coding.md`).
- **Project Conventions**: See [`AGENTS.md`](./AGENTS.md) for directory layout, design invariants, and verification commands.

## Star History

<a href="https://www.star-history.com/#VintLin/dev-atlas&Date">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=VintLin/dev-atlas&type=Date&theme=dark" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=VintLin/dev-atlas&type=Date" />
   <img alt="Star History Chart" src="https://api.star-history.com/svg?repos=VintLin/dev-atlas&type=Date" />
 </picture>
</a>

## License

MIT License — see [`LICENSE`](./LICENSE) for details.
