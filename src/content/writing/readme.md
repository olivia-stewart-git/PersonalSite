# Arkle.me

A personal portfolio site built with Vue 3, TypeScript, and Vite, themed to look like a desktop operating system.

## Getting Started

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Adding Content

Place `.md` files in `src/content/writing/`. The first `# H1` heading is used as the display title. Files are discovered automatically at build time.

## Deployment

Push to `main` and the GitHub Actions workflow deploys to GitHub Pages. Ensure **Settings > Pages > Source** is set to **GitHub Actions** in the repo.