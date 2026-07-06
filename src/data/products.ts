export type ProductCategory =
  | "self-priming"
  | "regenerative"
  | "centrifugal"
  | "openwell"
  | "borewell-4"
  | "borewell-6"
  | "jet";

export interface ProductSpecs {
  motorCapacity: string;
  speed: string;
  headRange: string;
  discharge: string;
  pipeSize: string;
  suctionLift: string;
}

export interface Product {
  id: string;
  name: string;
  shortName: string;
  slug: string;
  category: ProductCategory;
  categoryLabel: string;
  description: string;
  specs: ProductSpecs;
  features: string[];
  applications: string[];
  color: string;
  accentColor: string;
  pumpType: "monobloc" | "submersible" | "jet" | "centrifugal";
}

export const productFeatures = [
  { icon: "copper", label: "Copper Winding", description: "Premium copper winding for superior performance" },
  { icon: "brass", label: "Forged Brass Impeller", description: "Corrosion-resistant forged brass impeller" },
  { icon: "bearings", label: "Double Ball Bearings", description: "Heavy-duty double ball bearings" },
  { icon: "power", label: "Low Power Consumption", description: "Energy-efficient motor design" },
  { icon: "maintenance", label: "Low Maintenance", description: "Minimal upkeep required" },
  { icon: "efficiency", label: "High Efficiency", description: "Optimized hydraulic design" },
];

export const products: Product[] = [
  {
    id: "mini-monobloc-self-priming",
    name: "Mini Monobloc Self Priming Pump",
    shortName: "Mini Self Priming",
    slug: "self-priming-pump",
    category: "self-priming",
    categoryLabel: "Self Priming Pumps",
    description:
      "Compact self-priming monobloc pump ideal for domestic water supply, gardening, and small irrigation applications. Delivers reliable performance with automatic priming capability.",
    specs: {
      motorCapacity: "0.5 HP – 2 HP",
      speed: "2800 RPM",
      headRange: "6 – 35 meters",
      discharge: "Up to 60 LPM",
      pipeSize: "1\" × 1\"",
      suctionLift: "Up to 8 meters",
    },
    features: ["Self Priming", "Compact Design", "Thermal Overload Protection", "Low Noise Operation"],
    applications: ["Domestic", "Agriculture", "Irrigation"],
    color: "#2563EB",
    accentColor: "#1D4ED8",
    pumpType: "monobloc",
  },
  {
    id: "regenerative-self-priming",
    name: "Regenerative Self Priming Stage Monobloc Pump",
    shortName: "Regenerative Monobloc",
    slug: "regenerative-monobloc-pump",
    category: "regenerative",
    categoryLabel: "Regenerative Pumps",
    description:
      "Advanced regenerative self-priming stage monobloc pump designed for high suction lift applications with consistent water delivery and robust construction.",
    specs: {
      motorCapacity: "0.5 HP – 3 HP",
      speed: "2800 RPM",
      headRange: "10 – 50 meters",
      discharge: "Up to 80 LPM",
      pipeSize: "1\" × 1\"",
      suctionLift: "Up to 9 meters",
    },
    features: ["Regenerative Stage", "High Suction Lift", "Automatic Priming", "Cast Iron Body"],
    applications: ["Domestic", "Commercial", "Agriculture"],
    color: "#0891B2",
    accentColor: "#0E7490",
    pumpType: "monobloc",
  },
  {
    id: "single-phase-centrifugal",
    name: "Single Phase Centrifugal Monobloc Pump",
    shortName: "Single Phase Centrifugal",
    slug: "centrifugal-monobloc-pump",
    category: "centrifugal",
    categoryLabel: "Centrifugal Pumps",
    description:
      "Single phase centrifugal monobloc pump engineered for domestic and light commercial applications with excellent flow rates and energy efficiency.",
    specs: {
      motorCapacity: "0.5 HP – 5 HP",
      speed: "2800 RPM",
      headRange: "8 – 45 meters",
      discharge: "Up to 500 LPM",
      pipeSize: "1\" – 2\"",
      suctionLift: "Up to 7 meters",
    },
    features: ["Single Phase Motor", "High Flow Rate", "CI Pump Body", "Mechanical Seal"],
    applications: ["Domestic", "Commercial", "Industrial"],
    color: "#2563EB",
    accentColor: "#1E40AF",
    pumpType: "centrifugal",
  },
  {
    id: "three-phase-centrifugal",
    name: "Three Phase Centrifugal Monobloc Pump",
    shortName: "Three Phase Centrifugal",
    slug: "centrifugal-monobloc-pump",
    category: "centrifugal",
    categoryLabel: "Centrifugal Pumps",
    description:
      "Heavy-duty three phase centrifugal monobloc pump built for industrial and agricultural water transfer with superior durability and performance.",
    specs: {
      motorCapacity: "1 HP – 10 HP",
      speed: "2800 RPM",
      headRange: "10 – 60 meters",
      discharge: "Up to 1000 LPM",
      pipeSize: "1.5\" – 3\"",
      suctionLift: "Up to 7 meters",
    },
    features: ["Three Phase Motor", "Industrial Grade", "High Capacity", "Thermal Protection"],
    applications: ["Industrial", "Agriculture", "Commercial"],
    color: "#1D4ED8",
    accentColor: "#1E3A8A",
    pumpType: "centrifugal",
  },
  {
    id: "slow-speed-centrifugal",
    name: "Slow Speed Centrifugal Monobloc Pump",
    shortName: "Slow Speed Centrifugal",
    slug: "centrifugal-monobloc-pump",
    category: "centrifugal",
    categoryLabel: "Centrifugal Pumps",
    description:
      "Slow speed centrifugal monobloc pump operating at 1440 RPM for quiet operation and extended motor life in continuous duty applications.",
    specs: {
      motorCapacity: "0.5 HP – 7.5 HP",
      speed: "1440 RPM",
      headRange: "6 – 40 meters",
      discharge: "Up to 800 LPM",
      pipeSize: "1\" – 2.5\"",
      suctionLift: "Up to 6 meters",
    },
    features: ["1440 RPM Operation", "Quiet Performance", "Extended Life", "Low Vibration"],
    applications: ["Domestic", "Hotels", "Hospitals"],
    color: "#3B82F6",
    accentColor: "#2563EB",
    pumpType: "centrifugal",
  },
  {
    id: "horizontal-openwell",
    name: "Horizontal Openwell Submersible Pump",
    shortName: "Horizontal Openwell",
    slug: "openwell-submersible-pump",
    category: "openwell",
    categoryLabel: "Openwell Submersible Pumps",
    description:
      "Horizontal openwell submersible pump designed for open well and sump applications with stainless steel construction and reliable submersible operation.",
    specs: {
      motorCapacity: "0.5 HP – 5 HP",
      speed: "2800 RPM",
      headRange: "10 – 50 meters",
      discharge: "Up to 400 LPM",
      pipeSize: "1\" – 2\"",
      suctionLift: "Submersible",
    },
    features: ["SS Construction", "Horizontal Mount", "Water Cooled", "Corrosion Resistant"],
    applications: ["Agriculture", "Irrigation", "Industrial"],
    color: "#64748B",
    accentColor: "#475569",
    pumpType: "submersible",
  },
  {
    id: "vertical-openwell",
    name: "Vertical Openwell Submersible Pump",
    shortName: "Vertical Openwell",
    slug: "openwell-submersible-pump",
    category: "openwell",
    categoryLabel: "Openwell Submersible Pumps",
    description:
      "Vertical openwell submersible pump for deep open wells with compact vertical design and high efficiency water lifting capability.",
    specs: {
      motorCapacity: "1 HP – 7.5 HP",
      speed: "2800 RPM",
      headRange: "15 – 70 meters",
      discharge: "Up to 600 LPM",
      pipeSize: "1.5\" – 3\"",
      suctionLift: "Submersible",
    },
    features: ["Vertical Design", "Deep Well Compatible", "SS Impeller", "Oil Filled Motor"],
    applications: ["Agriculture", "Borewell Systems", "Irrigation"],
    color: "#94A3B8",
    accentColor: "#64748B",
    pumpType: "submersible",
  },
  {
    id: "4inch-borewell",
    name: "4 Inch Borewell Submersible Pump",
    shortName: "4\" Borewell",
    slug: "4inch-borewell-pump",
    category: "borewell-4",
    categoryLabel: "Borewell Submersible Pumps",
    description:
      "4 inch borewell submersible pump engineered for deep bore wells with multi-stage design for high head applications and long service life.",
    specs: {
      motorCapacity: "0.5 HP – 5 HP",
      speed: "2800 RPM",
      headRange: "20 – 150 meters",
      discharge: "Up to 300 LPM",
      pipeSize: "1\" – 1.5\"",
      suctionLift: "Submersible",
    },
    features: ["4\" Bore Compatible", "Multi-Stage", "SS Body", "High Head Design"],
    applications: ["Borewell Systems", "Domestic", "Agriculture"],
    color: "#71717A",
    accentColor: "#52525B",
    pumpType: "submersible",
  },
  {
    id: "6inch-borewell",
    name: "6 Inch Borewell Submersible Pump",
    shortName: "6\" Borewell",
    slug: "6inch-borewell-pump",
    category: "borewell-6",
    categoryLabel: "Borewell Submersible Pumps",
    description:
      "6 inch borewell submersible pump for large capacity water extraction from deep bore wells with robust construction and high flow output.",
    specs: {
      motorCapacity: "3 HP – 15 HP",
      speed: "2800 RPM",
      headRange: "30 – 200 meters",
      discharge: "Up to 800 LPM",
      pipeSize: "2\" – 3\"",
      suctionLift: "Submersible",
    },
    features: ["6\" Bore Compatible", "High Capacity", "Heavy Duty", "Sand Resistant"],
    applications: ["Borewell Systems", "Industrial", "Irrigation"],
    color: "#78716C",
    accentColor: "#57534E",
    pumpType: "submersible",
  },
  {
    id: "jet-pump",
    name: "Single & Multistage Jet Pump",
    shortName: "Jet Pump",
    slug: "jet-pump",
    category: "jet",
    categoryLabel: "Jet Pumps",
    description:
      "Single and multistage jet pump for deep well applications with excellent suction lift capability and reliable water delivery for domestic use.",
    specs: {
      motorCapacity: "0.5 HP – 2 HP",
      speed: "2800 RPM",
      headRange: "15 – 60 meters",
      discharge: "Up to 40 LPM",
      pipeSize: "0.75\" × 0.75\"",
      suctionLift: "Up to 9 meters",
    },
    features: ["Jet Ejector System", "Deep Well Compatible", "Self Priming", "Compact Size"],
    applications: ["Domestic", "Agriculture", "Commercial"],
    color: "#DC2626",
    accentColor: "#B91C1C",
    pumpType: "jet",
  },
];

export const categoryFilters = [
  { id: "all", label: "All Products" },
  { id: "self-priming", label: "Self Priming" },
  { id: "regenerative", label: "Regenerative" },
  { id: "centrifugal", label: "Centrifugal" },
  { id: "openwell", label: "Openwell" },
  { id: "borewell-4", label: "4\" Borewell" },
  { id: "borewell-6", label: "6\" Borewell" },
  { id: "jet", label: "Jet Pumps" },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, limit)
    .concat(
      products.filter(
        (p) => p.id !== product.id && p.category !== product.category
      )
    )
    .slice(0, limit);
}

export function getProductsBySlug(slug: string): Product[] {
  return products.filter((p) => p.slug === slug);
}
