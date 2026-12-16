# Gaspard Tumusiime: Portfolio

Personal portfolio of Gaspard Tumusiime, software engineer (React, TypeScript, Vite, Tailwind CSS).

Live: https://gaspardtj.github.io/gaspard-portfolio/

## Run locally

```
npm install
npm run dev
```

## Update content

All text lives in `src/data/` (profile, projects, experience, skills). Page titles and
descriptions for search engines live in `src/data/seo.json`.

## Deploy to GitHub Pages

```
npm run build:pages
```

This builds into `dist/` with the `/gaspard-portfolio/` base path and writes a page per
route, `404.html`, `sitemap.xml` and `robots.txt`. Publish `dist/` to the `gh-pages` branch.
