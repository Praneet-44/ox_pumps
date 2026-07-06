export interface Application {
  id: string;
  title: string;
  description: string;
  icon: string;
  image: string;
  benefits: string[];
}

export const applications: Application[] = [
  {
    id: "agriculture",
    title: "Agriculture",
    description:
      "Reliable water pumps for farming, crop irrigation, and livestock watering. Our agricultural pumps deliver consistent performance in demanding field conditions.",
    icon: "wheat",
    image: "agriculture",
    benefits: ["High flow rates for irrigation", "Durable for outdoor use", "Energy efficient operation", "Suitable for open wells and borewells"],
  },
  {
    id: "domestic",
    title: "Domestic Water Supply",
    description:
      "Premium pumps for home water supply, overhead tanks, and bathroom fittings. Quiet operation with low power consumption for everyday household needs.",
    icon: "home",
    image: "domestic",
    benefits: ["Compact design", "Low noise operation", "Automatic pressure maintenance", "Easy installation"],
  },
  {
    id: "industrial",
    title: "Industrial Water Transfer",
    description:
      "Heavy-duty pumps for industrial water transfer, cooling systems, and process water applications with robust construction and high reliability.",
    icon: "factory",
    image: "industrial",
    benefits: ["High capacity output", "Continuous duty rated", "Three phase options", "Industrial grade materials"],
  },
  {
    id: "hotels",
    title: "Hotels",
    description:
      "Efficient water pumping solutions for hotels and hospitality establishments ensuring uninterrupted water supply for guests and facilities.",
    icon: "building",
    image: "hotels",
    benefits: ["Silent operation", "Multiple outlet support", "Pressure boosting", "24/7 reliability"],
  },
  {
    id: "hospitals",
    title: "Hospitals",
    description:
      "Dependable pumps for healthcare facilities requiring consistent water pressure for critical operations, sanitation, and patient care areas.",
    icon: "heart-pulse",
    image: "hospitals",
    benefits: ["Reliable backup systems", "Clean water delivery", "Low maintenance", "Compliance ready"],
  },
  {
    id: "irrigation",
    title: "Irrigation Systems",
    description:
      "Specialized pumps for drip irrigation, sprinkler systems, and large-scale agricultural irrigation with optimized flow control.",
    icon: "droplets",
    image: "irrigation",
    benefits: ["Variable flow control", "High head capability", "Submersible options", "Long service life"],
  },
  {
    id: "borewell",
    title: "Borewell Systems",
    description:
      "Deep borewell submersible pumps in 4 inch and 6 inch configurations for extracting water from deep underground sources efficiently.",
    icon: "drill",
    image: "borewell",
    benefits: ["Deep well compatible", "Multi-stage design", "Sand resistant", "High efficiency motors"],
  },
];

export const whyChooseUs = [
  {
    icon: "award",
    title: "ISO Certified",
    description: "ISO 9001:2008 certified manufacturing processes ensuring world-class quality standards.",
  },
  {
    icon: "shield-check",
    title: "Quality Assurance",
    description: "Rigorous quality checks at every stage of production for reliable, long-lasting pumps.",
  },
  {
    icon: "cog",
    title: "Expert Manufacturing",
    description: "Experienced team with decades of pump manufacturing expertise in Coimbatore.",
  },
  {
    icon: "flask",
    title: "Advanced Testing",
    description: "State-of-the-art testing facilities ensuring every pump meets performance specifications.",
  },
  {
    icon: "headphones",
    title: "Customer Support",
    description: "Dedicated support team providing prompt assistance and after-sales service.",
  },
];
