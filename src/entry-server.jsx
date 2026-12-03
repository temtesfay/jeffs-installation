// Build-time entry: renders each page to static HTML (see scripts/prerender.mjs).
import { renderToString } from "react-dom/server"
import App from "./App.jsx"

export { buildHead, ROUTES, PAGE_META, FAQS, SITE } from "./seo.js"
export { default as business } from "./content/business.json"
export { PRICE_CATEGORIES, ADDITIONAL_SERVICES, TRIP_CHARGE, TRIP_CHARGE_AREAS } from "./prices.js"

export function render(path) {
  return renderToString(<App initialPath={path} />)
}
