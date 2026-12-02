// Price list data — shared by the Book page, structured data (JSON-LD) and llms.txt.

// ─── Book Page Price Data ─────────────────────────────────────────────────────
export const PRICE_CATEGORIES = [
  {
    id: "fridge", title: "Fridge & Waterline Install",
    images: [
      "/images/Fridge.webp",
      "/images/Fridge2.webp",
    ],
    photoLabels: ["Standard Fridge", "Panel-Ready Fridge"],
    waterline: true,
    includes: ["Deliver & position fridge", "Connect waterline for ice maker", "Level and secure unit", "Test ice maker & water dispenser"],
    note: "Panel-ready and built-in fridge installs available — contact us for a custom quote.",
    items: [
      { label: "Fridge Installation (No Water Hookup)", price: 30 },
      { label: "Fridge with Waterline Installation", price: 105 },
    ],
  },
  {
    id: "dishwasher", title: "Dishwasher Installation",
    images: [
      "/images/Dishwasher.webp",
      "/images/Dishwasher2.webp",
      "/images/Dishwasher3.webp",
      "/images/Dishwasher4.webp",
    ],
    photoLabels: ["Dishwasher", "Install View", "Panel Dishwasher", "Detail View"],
    includes: ["Disconnect & remove old unit", "Connect water supply & drain lines", "Secure and level dishwasher", "Test full cycle before leaving"],
    note: "Corner cabinet setup: additional charge applies.",
    items: [
      { label: "Dishwasher Installation", price: 172 },
    ],
  },
  {
    id: "microwave", title: "Microwave Installation",
    images: [
      "/images/MicrowaveOTR.webp",
      "/images/Trim-Kit-Microwave.webp",
    ],
    photoLabels: ["OTR Microwave", "Trim-Kit / Built-In"],
    includes: ["Remove existing unit", "Mount & secure over-range microwave", "Install trim kit if required", "Test all functions"],
    note: "Built-in microwave and trim kit installs also available.",
    items: [
      { label: "OTR Microwave Installation", price: 124 },
      { label: "Built-In Microwave / Trim Kit Installation", price: 100 },
    ],
  },
  {
    id: "range", title: "Gas & Electric Range",
    images: [
      "/images/Gas-Range.webp",
      "/images/Electric-Range.webp",
    ],
    photoLabels: ["Gas Range", "Electric Range"],
    includes: ["Disconnect & remove old unit", "Position and level range", "Connect gas or electrical supply", "Test all burners and oven functions"],
    note: "Gas line modifications are not included and may require a licensed gas fitter.",
    items: [
      { label: "Gas Stove Installation", price: 163 },
      { label: "Electric Stove Installation", price: 30 },
    ],
  },
  {
    id: "hoodfan", title: "Hood Fan Installation",
    images: [
      "/images/Under-Cabinet-Hood-Fan.webp",
      "/images/Insert-Hood-Fan.webp",
    ],
    photoLabels: ["Under-Cabinet Hood", "Insert Hood Fan"],
    includes: ["Chimney, island, insert & under-cabinet hood fans", "Ductwork connection", "Secure mounting", "Test fan speeds & lighting"],
    note: "Custom chimney hood installs available — pricing varies.",
    items: [
      { label: "Under-Cabinet Hood Fan Installation", price: 120 },
      { label: "Insert Hood Fan Installation", price: 152 },
      { label: "Chimney Hood Fan Installation", price: 295 },
      { label: "Island Hood Fan Installation", price: 425 },
    ],
  },
  {
    id: "cooktop", title: "Cook Top Installation",
    images: [
      "/images/Gas-CookTop.webp",
      "/images/Electric-Cooktop.webp",
    ],
    photoLabels: ["Gas Cooktop", "Electric Cooktop"],
    includes: ["Gas or electric cooktop installation", "Cutout & sealing", "Connect supply lines", "Full safety test"],
    note: "Gas line modifications are not included and may require a licensed gas fitter.",
    items: [
      { label: "Cooktop Installation Gas", price: 160 },
      { label: "Cooktop Installation Electric", price: 110 },
    ],
  },
  {
    id: "walloven", title: "Wall Oven",
    images: [
      "/images/Wall-Oven.webp",
      "/images/Double-Wall-Oven.webp",
    ],
    photoLabels: ["Single Wall Oven", "Double Wall Oven"],
    includes: ["Single or double wall oven installation", "Electrical connection", "Secure in cabinet cutout", "Test all oven functions"],
    note: "Cabinet modifications are not included in standard pricing.",
    items: [
      { label: "Wall Oven Installation", price: 160 },
      { label: "Double Wall Oven Installation", price: 220 },
    ],
  },
  {
    id: "laundry", title: "Washer & Dryer",
    images: [
      "/images/Washer-and-Dryer-Stacked.webp",
      "/images/Washer-and-dryer-sidebyside.webp",
    ],
    photoLabels: ["Stacked Unit", "Side by Side"],
    includes: ["Washer & dryer hookup", "Connect water supply & drain", "Vent connection for dryers", "Level and test both units"],
    note: "Stacking washer & dryer: +$60. Venting modifications are an additional charge.",
    items: [
      { label: "Washer & Dryer Installation", price: 173 },
      { label: "Gas Washer & Dryer Installation", price: 183 },
    ],
  },
  {
    id: "tvmount", title: "TV Mounting",
    images: ["/images/General.webp"],
    includes: ["Mount TV securely to wall", "Locate studs & level bracket", "Tidy cable routing where possible", "Test TV once mounted"],
    note: "Wall bracket supplied by customer. Concealed in-wall wiring is quoted separately.",
    items: [
      { label: "TV Mount Installation", price: 110 },
    ],
  },
]

// ─── Additional Services & Trip Charges ───────────────────────────────────────
export const ADDITIONAL_TITLE = "Additional Services"
export const HAUL_AWAY = { label: "Haul Away Old Appliance", price: 30 }
export const ADDITIONAL_SERVICES = [
  HAUL_AWAY,
  { label: "Stacking Washer & Dryer", price: 60 },
  { label: "Water & Drain Line Extension", price: 150 },
  { label: "Relocate Appliance to Another Unit (per appliance)", price: 10 },
]
export const TRIP_CHARGE = 60
export const TRIP_CHARGE_AREAS = ["Sherwood Park", "St. Albert", "Leduc", "Stony Plain", "Spruce Grove", "Fort Saskatchewan"]
