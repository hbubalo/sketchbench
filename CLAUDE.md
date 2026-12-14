# Project Rules & Design Standards

- **Stack:** Next.js / React + Tailwind CSS (prilagodi ako koristiš čisti HTML/JS).
- **Default Design Baseline:** Whenever building or editing UI components, apply principles from `taste-skill`, `apple-design`, and `impeccable`. Use `pick-ui-library` instead of hand-rolling complex primitives.
- **Motion Standards:** Apply `emil-design-eng` and `animation-performance` for all transitions (prefer `ease-out` / springs, animate only `transform` and `opacity`).
- **Verification:** Before finishing major UI changes, verify the rendered page via `playwright-cli` on desktop and mobile viewports.

- **Codebase Exploration:** Always use the `graphify` skill first before reading or refactoring multiple project files, so you build a compact structural graph instead of loading full files into context.
