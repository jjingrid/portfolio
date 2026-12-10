// After `vite build`: give every route its own copy of index.html with its own title, description
// and link-preview tags, so a link pasted into LinkedIn or Slack shows the right card.
// Also writes sitemap.xml and robots.txt.
import { readFile, writeFile } from "node:fs/promises"

const SITE = "https://www.jjingrid.com"
const IMAGE = SITE + "/og.jpg"
const HOME = "Yuezhou (Ingrid) Jiang. UX Design & Research, Branding & Content Creation. Seeking a Summer & Fall 2027 UX co-op."

const ROUTES = [
    { path: "/", file: "index.html", title: "Ingrid Jiang", description: HOME },
    { path: "/work", title: "Work · Ingrid Jiang", description: "UX, UI and brand projects by Yuezhou (Ingrid) Jiang." },
    { path: "/play", title: "Play · Ingrid Jiang", description: "Sock Goblin, a vibe-coded mini-game: help Piggy match five pairs of holiday socks before the alarm rings." },
    { path: "/about", title: "About · Ingrid Jiang", description: "About Yuezhou (Ingrid) Jiang, UX designer." },
    { path: "/work/onebook", title: "OneBook · Ingrid Jiang", description: "Every appointment in one app, booked around your free time. From interviews to a prototype tested over 8 rounds." },
    { path: "/work/aftertaste", title: "Aftertaste · Ingrid Jiang", description: "A taste of home, found through other people’s memories. 2nd place at Rekindle Designathon 2026." },
    { path: "/work/common-ground", title: "Common Ground · Ingrid Jiang", description: "A café brand identity and website, built by a team of three in 7.5 hours. 1st place at DesignJam 2026." },
]

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;")
const base = await readFile("dist/index.html", "utf8")

for (const r of ROUTES) {
    const url = SITE + (r.path === "/" ? "/" : r.path)
    const head = [
        `<title>${esc(r.title)}</title>`,
        `<meta name="description" content="${esc(r.description)}" />`,
        `<link rel="canonical" href="${url}" />`,
        `<meta property="og:site_name" content="Ingrid Jiang" />`,
        `<meta property="og:title" content="${esc(r.title)}" />`,
        `<meta property="og:description" content="${esc(r.description)}" />`,
        `<meta property="og:url" content="${url}" />`,
        `<meta property="og:image" content="${IMAGE}" />`,
        `<meta property="og:image:width" content="1200" />`,
        `<meta property="og:image:height" content="630" />`,
        `<meta name="twitter:card" content="summary_large_image" />`,
    ].join("\n    ")
    let html = base
        .replace(/<title>[\s\S]*?<\/title>\s*/, "")
        .replace(/<meta name="description"[^>]*>\s*/, "")
        .replace(/<meta property="og:(title|description)"[^>]*>\s*/g, "")
        .replace(/(<meta charset="UTF-8" \/>)/, "$1\n    " + head)
    // a plain summary for crawlers and anyone without JavaScript; React replaces it on load
    html = html.replace('<div id="root"></div>', `<div id="root"></div>\n    <noscript><h1>${esc(r.title)}</h1><p>${esc(r.description)}</p></noscript>`)
    const out = r.file ? "dist/" + r.file : "dist/_routes" + r.path.replace(/\//g, "_") + ".html"
    await writeFile(out, html)
}

await writeFile("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ROUTES.map((r) => `  <url><loc>${SITE}${r.path === "/" ? "/" : r.path}</loc></url>`).join("\n")}
  <url><loc>${SITE}/sock-goblin</loc></url>
</urlset>
`)
await writeFile("dist/robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`)
console.log("route pages, sitemap and robots written")
