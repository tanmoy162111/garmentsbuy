export type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };

export const NAV: NavItem[] = [
  { label: "About Us", href: "/about", children: [
    { label: "Overview", href: "/about#overview" },
    { label: "Our Story", href: "/about#story" },
    { label: "Newsroom", href: "/about#newsroom" },
    { label: "Awards", href: "/about#awards" },
  ]},
  { label: "Sustainability & Compliance", href: "/sustainability", children: [
    { label: "Our Commitment", href: "/sustainability#commitment" },
    { label: "Environment", href: "/sustainability#environment" },
    { label: "Social", href: "/sustainability#social" },
    { label: "Supply Chain", href: "/sustainability#supply-chain" },
    { label: "Certifications", href: "/sustainability#certifications" },
    { label: "Reports", href: "/sustainability#reports" },
  ]},
  { label: "Capabilities", href: "/capabilities", children: [
    { label: "Sourcing", href: "/capabilities#sourcing" },
    { label: "Merchandising", href: "/capabilities#merchandising" },
    { label: "Quality Assurance", href: "/capabilities#qa" },
    { label: "Compliance & Logistics", href: "/capabilities#logistics" },
  ]},
  { label: "Innovation", href: "/innovation", children: [
    { label: "Digital Sourcing", href: "/innovation#digital" },
    { label: "Technology", href: "/innovation#technology" },
  ]},
  { label: "People", href: "/people", children: [
    { label: "Life at Meridian", href: "/people#life" },
    { label: "Culture", href: "/people#culture" },
    { label: "Careers", href: "/people#careers" },
  ]},
  { label: "Contact Us", href: "/contact" },
];

export const BRAND = {
  name: "Meridian Sourcing",
  tagline: "Sourcing the world's wardrobe from Bangladesh",
  kicker: "Bangladesh · Est. 1998",
  heroSub: "Full-service apparel sourcing, merchandising and quality assurance — sketch to shipment.",
};

export const STATS = [
  { value: 25, suffix: "+", label: "Years" },
  { value: 120, suffix: "+", label: "Partner factories" },
  { value: 8, suffix: "M", label: "Units / month" },
  { value: 30, suffix: "+", label: "Countries shipped" },
];

export const CLIENTS = ["NORTHWIND", "BRANDT & CO", "AURELIA", "VESTRA", "KESTREL", "LUMEN", "HOLLAND", "PARAGON"];

export const CAPABILITY_CARDS = [
  { title: "Knitwear", blurb: "T-shirts, polos, sportswear, loungewear.", image: "/images/cap-knit.svg" },
  { title: "Woven", blurb: "Shirts, blouses, dresses, outerwear.", image: "/images/cap-woven.svg" },
  { title: "Denim", blurb: "Jeans, jackets, washes and finishes.", image: "/images/cap-denim.svg" },
  { title: "Sweater", blurb: "Jumpers, cardigans, fine to chunky gauge.", image: "/images/cap-sweater.svg" },
  { title: "Workwear", blurb: "Uniforms, hi-vis, medical, corporate.", image: "/images/cap-workwear.svg" },
];

export const SERVICES = [
  { id: "sourcing", title: "Sourcing", blurb: "Factory matching, costing and negotiation across a vetted partner network." },
  { id: "merchandising", title: "Merchandising", blurb: "Development, sampling and critical-path management from concept to bulk." },
  { id: "qa", title: "Quality Assurance", blurb: "Inline and final inspection to AQL, with full pre-shipment QC." },
  { id: "logistics", title: "Compliance & Logistics", blurb: "Social/technical audits, documentation, shipping and live tracking." },
];

export const PROCESS = ["Design", "Sampling", "Production", "Quality Control", "Shipping"];

export const CERTS = ["BSCI", "WRAP", "Sedex", "OEKO-TEX", "GOTS", "ISO 9001"];

export const HOME_MODULES = {
  intro: {
    heading: "Clothing the world, sourced with trust",
    body: "Since 1998, Meridian has connected global brands with Bangladesh's finest, most compliant manufacturers — a true one-stop sourcing partner from first sketch to final shipment.",
  },
  story: {
    kicker: "The Meridian Story", heading: "From a Dhaka desk to 30+ markets",
    body: "What began as one merchandiser's promise — honest, transparent sourcing — is today a buying house trusted by brands on five continents.",
    cta: "Read our story", href: "/about#story", image: "/images/story.svg",
  },
  sustainability: {
    kicker: "Sustainability & Compliance", heading: "Beyond compliance",
    body: "Every partner factory is audited against BSCI, WRAP, Sedex and OEKO-TEX standards. Ethical, accountable, transparent — by default.",
    cta: "Our commitment", href: "/sustainability#commitment", image: "/images/sustainability.svg",
  },
  innovation: {
    kicker: "Innovation", heading: "Sourcing, smarter",
    body: "Real-time order tracking, digital QA reporting and a live critical-path dashboard keep your collection on time and on standard.",
    cta: "See how", href: "/innovation#digital", image: "/images/innovation.svg",
  },
  people: {
    kicker: "Our People", heading: "Powered by people who care",
    body: "Merchandisers, QA inspectors and compliance experts on the ground in Dhaka — your team in Bangladesh.",
  },
};
