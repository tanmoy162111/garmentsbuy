export type NavItem = { label: string; href: string; children?: { label: string; href: string }[] };

export const BRAND = {
  name: "Woolberry Tex",
  tagline: "Where quality meets global fashion, we make it happen",
  kicker: "Apparel Sourcing & Buying House · Dhaka, Bangladesh",
  heroSub: "A leading apparel sourcing and buying house delivering high-quality products, competitive pricing and reliable supply-chain solutions to international buyers worldwide.",
  promise: "Delivering Quality, Creating Value, Building Trust.",
};

export const CONTACT = {
  address: "Room-01, 3rd Floor, Kushol Center, Sector-03, Uttara, Dhaka",
  phone: "+880 1624 285070",
  email: "info@woolberrytex.com",
  website: "www.woolberrytex.com",
};

export const NAV: NavItem[] = [
  { label: "About Us", href: "/about", children: [
    { label: "Overview", href: "/about#overview" },
    { label: "Bangladesh Garment Industry", href: "/about#bangladesh-industry" },
    { label: "Core Values", href: "/about#values" },
    { label: "Mission & Vision", href: "/about#mission-vision" },
  ]},
  { label: "Products", href: "/products" },
  { label: "Services", href: "/services", children: [
    { label: "Our Services", href: "/services#services" },
    { label: "Global Buyer Support", href: "/services#buyer-support" },
    { label: "Product Development & Sampling", href: "/services#product-development" },
    { label: "Production Management", href: "/services#production-management" },
  ]},
  { label: "Quality & Compliance", href: "/quality-compliance", children: [
    { label: "Quality Assurance", href: "/quality-compliance#quality-assurance" },
    { label: "Compliance & Sustainability", href: "/quality-compliance#compliance" },
    { label: "Legal & Ethical Practices", href: "/quality-compliance#legal-ethical" },
  ]},
  { label: "Supply Chain", href: "/supply-chain" },
  { label: "Contact Us", href: "/contact" },
];

export const STATS = [
  { value: 24, suffix: "+", label: "Product categories" },
  { value: 100, suffix: "%", label: "Compliant factories" },
  { value: 360, suffix: "°", label: "Sourcing support" },
  { value: 1, suffix: "-stop", label: "Sourcing solution" },
];

export const CORE_VALUES = [
  "Quality Excellence",
  "Integrity & Transparency",
  "Compliance & Sustainability",
  "Customer Satisfaction",
  "Continuous Improvement",
  "Reliability & Responsibility",
  "Commitment to Excellence",
  "Timely Delivery",
  "Value Creation",
];

export const PROMISE = "To deliver quality products, ethical sourcing solutions and exceptional service while building lasting partnerships with buyers around the world.";

export const MISSION = "To provide global buyers with high-quality products through ethical sourcing, strict quality control, competitive pricing and timely delivery while maintaining complete transparency and customer satisfaction.";

export const VISION = "To become one of the most trusted and reliable sourcing and buying organizations in Bangladesh by creating long-term partnerships with customers worldwide through quality, integrity and innovation.";

export const ABOUT_US = [
  "Woolberry Tex is a leading apparel sourcing and buying house based in Bangladesh, dedicated to providing high-quality products, competitive pricing and reliable supply-chain solutions to international buyers worldwide.",
  "Woolberry Tex specializes in sourcing, product development, quality assurance, production management, compliance monitoring and export coordination. Our commitment is to ensure that every order is executed with excellence, transparency and professionalism.",
];

export const BANGLADESH_INDUSTRY = [
  "The Bangladesh garment industry is one of the world's leading apparel manufacturing hubs, playing a vital role in global textile and clothing supply chains. It is well known for its large production capacity, cost-effective manufacturing, and ability to fulfil bulk orders for international brands and retailers.",
  "The industry covers a wide range of products including knitwear, woven garments, and denim, supported by a strong network of factories and skilled workers. With continuous development in technology, infrastructure, and quality standards, Bangladesh has become a trusted sourcing destination for global buyers seeking reliable, high-quality, and competitively priced apparel solutions.",
];

export type ProductCategory = { name: string; items: string[]; note?: string };

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  { name: "Knitwear", items: ["Polo Shirts", "Tank Tops", "Sweatshirts", "Hoodies", "Joggers", "Leggings", "Sportswear", "Activewear", "Thermal Wear", "Sleepwear", "Children's Knitwear"], note: "Fabric: Cotton, Organic Cotton, Polyester, Cotton Blends & Sustainable Fabrics." },
  { name: "Woven Garments", items: ["Formal Shirts", "Casual Shirts", "Blouses", "Dresses", "Trousers", "Chino Pants", "Cargo Pants", "Shorts", "Skirts", "Jackets", "Workwear", "Uniforms"], note: "Fabric: Poplin, Twill, Oxford, Linen, Cotton Stretch & Polyester-Cotton Blends." },
  { name: "Denim Products", items: ["Skinny Jeans", "Straight Fit Jeans", "Denim Jackets", "Denim Shirts", "Denim Shorts", "Denim Skirts", "Denim Dresses", "Denim Overalls", "Children's Denim Wear"], note: "Finishing: Stone Wash, Enzyme Wash, Vintage Wash, Distressed Wash & Eco-Friendly Denim Processing." },
  { name: "Winter Wear", items: ["Hoodies", "Sweatshirts", "Cardigans", "Pullovers", "Jackets", "Coats", "Thermal Tops", "Winter Leggings"] },
  { name: "Sweaters", items: ["Pullover Sweaters", "Cardigan Sweaters", "V-Neck Sweaters", "Crew Neck Sweaters", "Turtleneck Sweaters"] },
  { name: "Work Wear", items: ["Industrial Work Shirts", "Work Trousers", "Coveralls", "Bib Overalls", "Work Jackets", "Safety Vests", "T-Shirts", "Polo Shirts", "Uniforms"] },
  { name: "Sleep Wear", items: ["Pajama Sets", "Nightgowns", "Sleepshirts", "Sleep Shorts", "Sleep Pants", "Camisole Sleep Sets", "Thermal Sleepwear", "Maternity Sleepwear"] },
  { name: "Children's Wear", items: ["Kids T-Shirts", "Polo Shirts", "Jeans", "Trousers", "Shorts", "Skirts", "Baby Rompers", "Bodysuits", "Hoodies", "Sweatshirts", "Jackets", "Sleepwear Sets"] },
  { name: "Active Wear", items: ["Gym Tank Tops", "Yoga / Gym Leggings", "Hoodies", "Sports Sweatshirts", "Tops", "Jackets", "Joggers", "Tracksuits", "Athletic Sets"] },
  { name: "Sports Wear", items: ["Jerseys", "Sports Polo Shirts", "T-Shirts", "Shorts", "Jackets", "Hoodies", "Sweatshirts", "Pants", "Joggers"] },
  { name: "Lingerie", items: ["Bra / Panty Sets", "Briefs", "Thongs", "Boyshorts", "Bodysuits", "Chemises", "Babydolls", "Lingerie Robes", "Nightwear Sets"] },
  { name: "Leather Goods", items: ["Leather Jackets", "Shorts", "Handbags", "Leather Backpacks", "Wallets", "Belts", "Card Holders", "Key Holders", "Gloves", "Shoes", "Boots"] },
  { name: "Jute Products", items: ["Jute Bags", "Pouches", "Sacks", "Floor Mats", "Carpets", "Wall Hangings", "Storage Baskets", "Cushion Covers", "Rope & Twine Products"] },
  { name: "Footwear Products", items: ["Sneakers", "Shoes", "Loafers", "Boots", "Sandals", "Slippers", "Espadrilles", "Moccasins", "Industrial Boots", "Hiking Shoes", "Socks"] },
  { name: "Home Textiles", items: ["Bed Sheets", "Duvet Covers", "Blankets", "Throws", "Mattress", "Curtain", "Table Cloths", "Towels", "Bathrobes"] },
  { name: "Uniforms", items: ["School & College", "Corporate", "Hotel Staff", "Airline Cabin Crew", "Hospital Nurse Uniform", "Doctor Apron", "Industrial Coveralls", "Factory Worker", "Security Guard", "Maintenance Staff", "Housekeeping Uniforms"] },
];

export const SERVICES = [
  "Product Sourcing",
  "Product Development",
  "Vendor Selection",
  "Trim & Fabrics Sourcing",
  "Cost Negotiation",
  "Sampling Management",
  "Production Monitoring",
  "Quality Control & Inspection",
  "Compliance Monitoring",
  "Logistics Support",
  "Export Documentation Support",
];

export const SERVICES_INTRO = "Woolberry Tex provides complete apparel export support services to ensure reliable and timely delivery for global buyers. We are committed to maintaining strong supplier coordination, strict quality control, and efficient logistics management to deliver world-class apparel solutions.";

export type Block = { title: string; body: string };

export const BUYER_SUPPORT: Block[] = [
  { title: "End-to-End Sourcing & Development Support", body: "We provide complete assistance from product development to final shipment, ensuring global buyers receive a smooth and hassle-free sourcing experience. This includes fabric selection, sample development, cost negotiation, and production coordination. Our goal is to help buyers convert their ideas into finished products efficiently and accurately." },
  { title: "Real-Time Communication & Order Transparency", body: "We maintain continuous and transparent communication with buyers throughout the entire production cycle. Regular updates on sampling, production status, quality checks, and shipment schedules ensure buyers stay fully informed at every stage, reducing risk and improving trust, enabling quick decision-making, faster approvals, and smooth workflow management." },
  { title: "Quality Assurance & On-Time Delivery Commitment", body: "We implement strict quality control at every production stage and ensure all products meet international standards and buyer requirements. Along with quality assurance, we focus strongly on on-time shipment and reliable delivery, helping buyers maintain their market deadlines without disruption." },
];

export const PRODUCT_DEVELOPMENT = [
  "Trend analysis and product concept development based on buyer requirements",
  "Fabric selection and trim sourcing for approved designs",
  "Tech pack review and specification clarification with buyers",
  "Sample development including proto, fit, and pre-production samples",
  "Size set and measurement verification for accuracy",
  "Buyer feedback integration and sample revision management",
  "Final sample approval before bulk production start",
];

export const PRODUCTION_MANAGEMENT = [
  "Production planning and factory capacity allocation",
  "Material sourcing and raw material readiness tracking",
  "Continuous production monitoring and progress updates",
  "Quality control during inline, midline, and final stages",
  "Coordination between merchandising, production, and factory teams",
  "Risk identification and problem-solving during production",
  "On-time shipment planning and delivery execution",
];

export const QUALITY_ASSURANCE = [
  "At Woolberry Tex, we implement strict quality control procedures including fabric inspection, inline production checks, measurement verification, workmanship evaluation, and final random inspections. Our commitment to quality helps minimize defects, maintain product consistency, and ensure that every shipment meets the highest standards of excellence and customer satisfaction.",
  "Our experienced quality assurance team works closely with manufacturing partners to identify and resolve potential issues before shipment. Through continuous monitoring, detailed reporting, and adherence to international quality standards, we ensure that buyers receive products that meet their specifications, strengthen brand reputation, and build long-term customer confidence.",
];

export const COMPLIANCE = {
  heading: "Ethical Manufacturing & Compliance Standards",
  items: [
    "Strict compliance with international labor laws and buyer codes of conduct",
    "Ensuring safe, healthy and secure working environments",
    "Regular workplace safety and worker welfare monitoring",
    "Promoting fair wages and ethical employment practices",
    "Promoting eco-friendly and sustainable manufacturing practices",
  ],
};

export const LEGAL_ETHICAL = [
  "Legal Compliance",
  "Proper Export Documentation",
  "Ethical Sourcing",
  "Labor & Human Rights",
  "Business Transparency",
  "Environmental Responsibility",
  "Anti-Corruption Policy",
  "Quality & Compliance Assurance",
  "Ethical and Sustainable Sourcing",
];

export const SUPPLY_CHAIN_MGMT = {
  heading: "Our end-to-end supply chain management includes",
  items: [
    "End-to-end production planning and scheduling",
    "Continuous monitoring of factory production progress",
    "Strong coordination between sourcing, merchandising & production teams",
    "Efficient logistics planning and shipment coordination",
    "Ensuring on-time delivery and shipment performance",
    "Real-time order tracking and transparent buyer communication",
  ],
};

export const LOGISTICS = [
  "At Woolberry Tex, we provide comprehensive supply chain and logistics support to ensure the smooth movement of products from sourcing and production to final delivery. Our team closely coordinates with suppliers, manufacturers, freight forwarders, and shipping partners to maintain efficient operations, minimize delays, and ensure timely execution of every order.",
  "Our dedicated team manages production planning, shipment scheduling, export documentation, and delivery tracking to provide complete visibility and control. We help buyers reduce lead times, minimize risks, and ensure products reach their destination safely and on schedule.",
];

export const WHY_US = [
  "Reliable Buying House in Bangladesh",
  "Strong Network of Compliant Factories",
  "Competitive Pricing",
  "High-Quality Products",
  "Professional Merchandising Team",
  "Strict Quality Control",
  "Timely Delivery",
  "One-Stop Sourcing Solution",
  "Global Export Expertise",
];

export const FOOTER_CTA = {
  heading: "Tell us what you're sourcing next.",
  cta: "Start a conversation",
  href: "/contact",
};

export const HOME_MODULES = {
  intro: {
    kicker: "Who we are",
    heading: "A trusted sourcing partner from Bangladesh",
    body: "Woolberry Tex connects international buyers with Bangladesh's most capable, compliant manufacturers — a one-stop buying house for sourcing, development, quality assurance and export.",
  },
  stats: { kicker: "At a glance", heading: "Built for global buyers" },
  products: {
    kicker: "What we make", heading: "From knitwear to home textiles",
    body: "Knitwear, woven, denim, sweaters, activewear, lingerie, leather, jute, footwear, home textiles and uniforms — 24+ product categories under one roof.",
    cta: "Explore products", href: "/products", image: "/images/story.jpg",
  },
  quality: {
    kicker: "Quality & Compliance", heading: "Inspected at every stage",
    body: "Fabric inspection, inline checks, measurement verification and final random inspection — every shipment meets international standards and buyer codes of conduct.",
    cta: "Our quality approach", href: "/quality-compliance#quality-assurance", image: "/images/sustainability.jpg",
  },
  supply: {
    kicker: "Supply Chain", heading: "Complete visibility, on time",
    body: "End-to-end production planning, shipment coordination, export documentation and real-time order tracking keep your collection on schedule.",
    cta: "How we deliver", href: "/supply-chain", image: "/images/innovation.jpg",
  },
};
