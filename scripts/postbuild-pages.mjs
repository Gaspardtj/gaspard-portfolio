// Runs after `vite build --mode pages`. GitHub Pages has no server-side routing,
// so this writes a real HTML file for every page (each with its own title,
// description and canonical URL, which helps Google index them), a 404.html
// fallback, a sitemap.xml and a .nojekyll marker.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const dist = "dist";
const seo = JSON.parse(readFileSync("src/data/seo.json", "utf8"));
const template = readFileSync(join(dist, "index.html"), "utf8");
const today = new Date().toISOString().slice(0, 10);

const escape = (s) =>
  s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const pageUrl = (route) =>
  `${seo.siteUrl}${route === "/" ? "/" : `${route}/`}`;

function render(route, { title, description }) {
  const url = pageUrl(route);
  return template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escape(title)}</title>`)
    .replace(
      /(<meta\s+name="description"\s+content=")[^"]*(")/,
      `$1${escape(description)}$2`
    )
    .replace(
      /(<meta\s+property="og:description"\s+content=")[^"]*(")/,
      `$1${escape(description)}$2`
    )
    .replace(
      /(<meta property="og:title" content=")[^"]*(")/,
      `$1${escape(title)}$2`
    )
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`);
}

for (const [route, meta] of Object.entries(seo.routes)) {
  const html = render(route, meta);
  const dir = route === "/" ? dist : join(dist, route.slice(1));
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "index.html"), html);
}

writeFileSync(join(dist, "404.html"), template);
writeFileSync(join(dist, ".nojekyll"), "");

const urls = Object.keys(seo.routes)
  .map(
    (route) =>
      `  <url>\n    <loc>${pageUrl(route)}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${route === "/" ? "1.0" : "0.8"}</priority>\n  </url>`
  )
  .join("\n");
writeFileSync(
  join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
);
writeFileSync(
  join(dist, "robots.txt"),
  `User-agent: *\nAllow: /\n\nSitemap: ${seo.siteUrl}/sitemap.xml\n`
);

console.log(`Pages build ready: ${Object.keys(seo.routes).length} pages, sitemap.xml, 404.html`);
