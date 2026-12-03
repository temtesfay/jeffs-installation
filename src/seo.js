// SEO data — page routes, titles/descriptions, FAQs and JSON-LD.
// Used by the app (document.title on navigation) and by scripts/prerender.mjs,
// which writes these tags into each page's static HTML at build time.
// Prices and business details come from the admin-editable files in src/content/,
// so everything here stays in sync when someone edits the site in /admin.

import { PRICE_CATEGORIES, ADDITIONAL_SERVICES, HAUL_AWAY, TRIP_CHARGE, TRIP_CHARGE_AREAS } from "./prices.js"
import business from "./content/business.json"

const toE164 = (display) => "+1-" + display.replace(/\D/g, "").slice(-10).replace(/(\d{3})(\d{3})(\d{4})/, "$1-$2-$3")

export const SITE = {
  url: "https://jeffsinstallation.ca",
  name: business.name,
  shortName: "Jeff's Installation",
  phone: toE164(business.phone),
  phoneDisplay: business.phone,
  phones: [business.phone, business.phone2].filter(Boolean).map(toE164),
  email: business.email,
  logo: "https://jeffsinstallation.ca/apple-touch-icon.png",
  ogImage: "https://jeffsinstallation.ca/og-image.jpg",
  areas: business.locationsLine.split(/\s*[·,|]\s*/).filter(Boolean),
}

export const ROUTES = {
  home: "/",
  services: "/services",
  about: "/about",
  contact: "/contact",
  book: "/book",
}

export function pageFromPath(path = "/") {
  const clean = path.replace(/\.html$/, "").replace(/\/+$/, "") || "/"
  return Object.keys(ROUTES).find((k) => ROUTES[k] === clean) || "notfound"
}

// Lowest price in a price-list section (by its fixed id), or null if the section is gone.
const fromPrice = (id) => {
  const items = PRICE_CATEGORIES.find((c) => c.id === id)?.items || []
  return items.length ? Math.min(...items.map((i) => i.price)) : null
}
const lowest = Math.min(...PRICE_CATEGORIES.flatMap((c) => c.items.map((i) => i.price)))
const list = (arr) => (arr.length > 1 ? arr.slice(0, -1).join(", ") + " and " + arr.at(-1) : arr.join(""))
const PHONE = SITE.phoneDisplay

const bookDescription = (() => {
  const parts = [["dishwasher", "dishwasher"], ["laundry", "washer & dryer"], ["microwave", "microwave"]]
    .filter(([id]) => fromPrice(id) !== null)
    .map(([id, name]) => `${name} from $${fromPrice(id)}`)
  return `Appliance installation prices in Edmonton: ${parts.join(", ")} and more. Book online or call ${PHONE}.`
})()

// Titles: 50–60 chars. Descriptions: 120–160 chars with a CTA + phone number.
export const PAGE_META = {
  home: {
    title: "Appliance Installation Edmonton | Jeff's Installation",
    description: `Professional appliance installation in Edmonton: dishwashers, fridges, stoves, hood fans and laundry. Fully insured, 1-year warranty. Call ${PHONE}.`,
  },
  services: {
    title: "Installation Services in Edmonton | Jeff's Installation",
    breadcrumb: "Services",
    description: `Standard, multi-family and custom appliance installation in Edmonton for homeowners, builders and property managers. Free quotes. Call ${PHONE}.`,
  },
  about: {
    title: "About Jeff's Installation | Edmonton Appliance Installers",
    breadcrumb: "About",
    description: `Jeff's Installation LTD is a local, fully insured Edmonton appliance installer serving homeowners, builders and realtors since 2019. Call ${PHONE}.`,
  },
  contact: {
    title: "Contact Jeff's Installation | Edmonton Appliance Installer",
    breadcrumb: "Contact",
    description: `Contact Jeff's Installation to book an appliance install in Edmonton. Call ${PHONE} or send a request online. Same-day service often available.`,
  },
  book: {
    title: "Appliance Installation Prices Edmonton | Jeff's Installation",
    breadcrumb: "Prices & Booking",
    description: bookDescription,
  },
  notfound: {
    title: "Page Not Found | Jeff's Installation",
    description: `The page you were looking for could not be found. Browse appliance installation services in Edmonton or call Jeff's Installation at ${PHONE}.`,
    noindex: true,
  },
}

// Visible on the home page and mirrored in FAQPage JSON-LD (the two must match).
// Answers are built from the live price list, so editing prices in /admin updates them too.
const costParts = [["dishwasher", "dishwasher installation"], ["laundry", "washer and dryer installation"], ["microwave", "microwave installation"]]
  .filter(([id]) => fromPrice(id) !== null)
  .map(([id, name]) => `${name} from $${fromPrice(id)}`)

export const FAQS = [
  {
    q: "How much does appliance installation cost in Edmonton?",
    a: `Standard installs start at $${lowest}${costParts.length ? `, with ${list(costParts)}` : ""}. The full price list is on our booking page.`,
  },
  ...(fromPrice("dishwasher") !== null ? [{
    q: "How much does dishwasher installation cost in Edmonton?",
    a: `Standard dishwasher installation in Edmonton starts at $${fromPrice("dishwasher")}. Corner cabinet setups and water or drain line extensions cost extra.`,
  }] : []),
  {
    q: "What areas do you serve?",
    a: `We're based in Edmonton and serve ${SITE.areas.join(", ")} and surrounding areas.${TRIP_CHARGE_AREAS.length ? ` A $${TRIP_CHARGE} trip charge applies in ${list(TRIP_CHARGE_AREAS)}.` : ""}`,
  },
  ...(HAUL_AWAY ? [{
    q: "Do you haul away old appliances?",
    a: `Yes. Haul-away of your old appliance is $${HAUL_AWAY.price}. Just select it when you book.`,
  }] : []),
  {
    q: "What is not included in standard installation pricing?",
    a: "Standard prices assume existing hookups are in place. Venting, plumbing, electrical, gas line and cabinet modifications are quoted separately.",
  },
  {
    q: "Do you offer same-day appliance installation in Edmonton?",
    a: `Same-day installation is often available. Call us at ${PHONE} to confirm.`,
  },
  {
    q: "Is there a warranty on appliance installation?",
    a: "Yes. Every installation includes a 1-year workmanship warranty, and waterline installations come with a free water leak detector.",
  },
]

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;")

export function structuredData(page) {
  const biz = {
    "@type": "HomeAndConstructionBusiness",
    "@id": `${SITE.url}/#business`,
    name: SITE.name,
    alternateName: SITE.shortName,
    description: "Appliance installation for homeowners, builders, realtors and property managers in Edmonton and surrounding areas.",
    url: SITE.url,
    telephone: SITE.phones,
    email: SITE.email,
    logo: SITE.logo,
    image: SITE.ogImage,
    priceRange: "$$",
    foundingDate: "2019",
    address: { "@type": "PostalAddress", addressLocality: "Edmonton", addressRegion: "AB", addressCountry: "CA" },
    areaServed: [
      ...SITE.areas.map((name) => ({ "@type": "City", name })),
      ...TRIP_CHARGE_AREAS.map((name) => ({ "@type": "City", name })),
      { "@type": "State", name: "Alberta" },
      { "@type": "State", name: "British Columbia" },
    ],
    aggregateRating: { "@type": "AggregateRating", ratingValue: "5.0", bestRating: "5", reviewCount: "37" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Appliance Installation Services",
      itemListElement: [
        ...PRICE_CATEGORIES.flatMap((c) => c.items.map((i) => ({ label: i.label, price: i.price }))),
        ...ADDITIONAL_SERVICES.map((i) => ({ label: i.label, price: i.price })),
      ].map((i) => ({
        "@type": "Offer",
        price: String(i.price),
        priceCurrency: "CAD",
        itemOffered: { "@type": "Service", name: i.label },
      })),
    },
  }
  const website = {
    "@type": "WebSite",
    "@id": `${SITE.url}/#website`,
    url: SITE.url,
    name: SITE.shortName,
    publisher: { "@id": `${SITE.url}/#business` },
  }
  const graph = [biz, website]

  if (page !== "home" && page !== "notfound") {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE.url}/` },
        { "@type": "ListItem", position: 2, name: PAGE_META[page].breadcrumb, item: SITE.url + ROUTES[page] },
      ],
    })
  }
  if (page === "home") {
    graph.push({
      "@type": "FAQPage",
      mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    })
  }
  if (page === "services" || page === "book") {
    graph.push({
      "@type": "Service",
      name: "Appliance Installation in Edmonton",
      serviceType: "Appliance installation",
      provider: { "@id": `${SITE.url}/#business` },
      areaServed: { "@type": "City", name: "Edmonton" },
      url: SITE.url + ROUTES[page],
    })
  }
  return { "@context": "https://schema.org", "@graph": graph }
}

// Per-page <head> tags, written into each prerendered HTML file.
export function buildHead(page) {
  const m = PAGE_META[page]
  const url = page === "notfound" ? null : SITE.url + ROUTES[page]
  const tags = [
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}">`,
    `<meta name="robots" content="${m.noindex ? "noindex, nofollow" : "index, follow"}">`,
  ]
  if (url) tags.push(`<link rel="canonical" href="${url}">`)
  tags.push(
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="${esc(SITE.shortName)}">`,
    `<meta property="og:locale" content="en_CA">`,
    `<meta property="og:title" content="${esc(m.title)}">`,
    `<meta property="og:description" content="${esc(m.description)}">`,
    ...(url ? [`<meta property="og:url" content="${url}">`] : []),
    `<meta property="og:image" content="${SITE.ogImage}">`,
    `<meta property="og:image:width" content="1200">`,
    `<meta property="og:image:height" content="630">`,
    `<meta property="og:image:alt" content="Appliance installation by Jeff's Installation in Edmonton">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${esc(m.title)}">`,
    `<meta name="twitter:description" content="${esc(m.description)}">`,
    `<meta name="twitter:image" content="${SITE.ogImage}">`,
  )
  if (!m.noindex) {
    tags.push(`<script type="application/ld+json">${JSON.stringify(structuredData(page)).replace(/</g, "\\u003c")}</script>`)
  }
  return tags.join("\n    ")
}
