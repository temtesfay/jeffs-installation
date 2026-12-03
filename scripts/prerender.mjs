// Writes a static, SEO-ready HTML file per page, plus sitemap.xml and llms.txt.
// Runs after `vite build` and `vite build --ssr` (see package.json "build").
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath, pathToFileURL } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const dist = path.join(root, "dist")
const serverDir = path.join(root, "dist-server")
const { render, buildHead, ROUTES, PAGE_META, SITE, business, PRICE_CATEGORIES, ADDITIONAL_SERVICES, TRIP_CHARGE, TRIP_CHARGE_AREAS } =
  await import(pathToFileURL(path.join(serverDir, "entry-server.mjs")).href)

const template = fs.readFileSync(path.join(dist, "index.html"), "utf8")
const SEO_BLOCK = /<!--seo:start-->[\s\S]*?<!--seo:end-->/
if (!SEO_BLOCK.test(template)) throw new Error("index.html is missing the <!--seo:start--> block")

// Playbook length rules. Warn only: content is editable in /admin and a slightly
// long description should never block a deploy.
for (const [page, m] of Object.entries(PAGE_META)) {
  if (m.noindex) continue
  if (m.title.length < 50 || m.title.length > 60) console.warn(`WARNING: ${page} title is ${m.title.length} chars (want 50–60): ${m.title}`)
  if (m.description.length < 120 || m.description.length > 160) console.warn(`WARNING: ${page} description is ${m.description.length} chars (want 120–160): ${m.description}`)
}

const pages = { ...ROUTES, notfound: "/404" }
for (const [page, route] of Object.entries(pages)) {
  const body = render(route)
  const h1s = (body.match(/<h1[\s>]/g) || []).length
  if (h1s !== 1) throw new Error(`${page} has ${h1s} <h1> tags`)
  const html = template
    .replace(SEO_BLOCK, buildHead(page))
    .replace('<div id="root"></div>', `<div id="root">${body}</div>`)
  const file = route === "/" ? "index.html" : `${route.slice(1)}.html`
  fs.writeFileSync(path.join(dist, file), html)
  console.log(`prerendered ${route} -> dist/${file}`)
}

// sitemap.xml — absolute, clean URLs; indexable pages only.
const today = new Date().toISOString().slice(0, 10)
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${Object.values(ROUTES).map((r) => `  <url><loc>${SITE.url}${r}</loc><lastmod>${today}</lastmod></url>`).join("\n")}
</urlset>
`
fs.writeFileSync(path.join(dist, "sitemap.xml"), sitemap)

// llms.txt — generated from the same price data as the site so it never drifts.
const list = (arr) => (arr.length > 1 ? arr.slice(0, -1).join(", ") + " and " + arr.at(-1) : arr.join(""))
const llms = `# ${SITE.name}
> Professional appliance installation for homeowners, builders, realtors and property managers, based in Edmonton, Alberta, Canada.

Phone: ${[business.phone, business.phone2].filter(Boolean).join(" | ")}
Email: ${SITE.email}
Website: ${SITE.url}
Service area: ${SITE.areas.join(", ")} and surrounding areas
Founded: 2019

## Pages
- [Home](${SITE.url}/): overview, how it works, reviews and FAQ
- [Services](${SITE.url}/services): standard, multi-family and custom installation
- [Prices & Booking](${SITE.url}/book): full price list and online booking request
- [About](${SITE.url}/about): who we are and where we work
- [Contact](${SITE.url}/contact): phone, email and booking request

## Installation Prices (standard installs, CAD)
${PRICE_CATEGORIES.flatMap((c) => c.items).map((i) => `- ${i.label}: $${i.price}`).join("\n")}

## Additional Services
${ADDITIONAL_SERVICES.map((i) => `- ${i.label}: $${i.price}`).join("\n")}

## Trip Charge
- $${TRIP_CHARGE} trip charge for ${list(TRIP_CHARGE_AREAS)}

## Key Facts
- Fully insured
- 1-year workmanship warranty on all installations
- Free water leak detector with every waterline installation
- Same-day installation often available
- Built-in, panel-ready and multi-unit installs quoted on request
- 5-star rated on Google (37 reviews)

## Standard Pricing Disclaimer
Prices are for standard installations where existing hookups are in place and no venting, plumbing, electrical, gas line or cabinet modifications are required.
`
fs.writeFileSync(path.join(dist, "llms.txt"), llms)

// Shrink oversized photos (e.g. straight-from-phone uploads via /admin) in the built site.
// Same file name and format, so every link keeps working; only replaced when smaller.
const { default: sharp } = await import("sharp")
const imagesDir = path.join(dist, "images")
for (const name of fs.existsSync(imagesDir) ? fs.readdirSync(imagesDir) : []) {
  const file = path.join(imagesDir, name)
  const ext = path.extname(name).toLowerCase()
  const before = fs.statSync(file).size
  if (before < 150 * 1024 || ![".jpg", ".jpeg", ".png", ".webp"].includes(ext)) continue
  let img = sharp(file).rotate().resize({ width: 1280, height: 1280, fit: "inside", withoutEnlargement: true })
  img = ext === ".png" ? img.png({ compressionLevel: 9, palette: true }) : ext === ".webp" ? img.webp({ quality: 76 }) : img.jpeg({ quality: 76, mozjpeg: true })
  const out = await img.toBuffer()
  if (out.length < before) {
    fs.writeFileSync(file, out)
    console.log(`optimized images/${name}: ${Math.round(before / 1024)} KB -> ${Math.round(out.length / 1024)} KB`)
  }
}

fs.rmSync(serverDir, { recursive: true, force: true })
console.log("wrote sitemap.xml and llms.txt")
