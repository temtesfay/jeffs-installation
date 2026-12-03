// Price list data — edited in the admin page (/admin), stored in src/content/prices.json.
// Shared by the Book page, structured data (JSON-LD) and llms.txt.
import data from "./content/prices.json"

export const PRICE_PAGE = data.page

export const PRICE_CATEGORIES = data.categories.map((c) => ({
  ...c,
  images: (c.images || []).map((i) => i.src),
  photoLabels: (c.images || []).map((i) => i.label || ""),
  items: (c.items || []).map((i) => ({ label: i.label, price: Number(i.price) })),
}))

export const ADDITIONAL_TITLE = data.additionalServicesTitle
export const ADDITIONAL_SERVICES = (data.additionalServices || []).map((i) => ({ label: i.label, price: Number(i.price) }))
// The booking form's "Haul-away needed?" question is linked to this item (if it exists).
export const HAUL_AWAY = ADDITIONAL_SERVICES.find((s) => /haul/i.test(s.label)) || null
export const TRIP_CHARGE = Number(data.tripCharge)
export const TRIP_CHARGE_AREAS = data.tripChargeAreas || []
