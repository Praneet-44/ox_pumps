import type { Metadata } from "next";
import PageTransition from "@/components/layout/PageTransition";
import SectionHeading from "@/components/ui/SectionHeading";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import { Award, Factory, Users, Target } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about OX Pumps - ISO 9001 certified water pump manufacturer in Coimbatore with decades of expertise in domestic, agricultural and industrial pumps.",
};

const milestones = [
  { year: "Established", label: "Years of Excellence", value: "25+" },
  { year: "Products", label: "Pump Categories", value: "10+" },
  { year: "Quality", label: "ISO Certification", value: "9001:2008" },
  { year: "Reach", label: "States Served", value: "Pan India" },
];

const values = [
  {
    icon: Target,
    title: "Our Mission",
    description:
      "To deliver reliable, energy-efficient water pumps that empower farmers, households, and industries across India with uninterrupted water supply.",
  },
  {
    icon: Award,
    title: "Quality First",
    description:
      "Every OX pump undergoes rigorous testing at our advanced facilities to ensure it meets the highest performance and durability standards.",
  },
  {
    icon: Factory,
    title: "Modern Manufacturing",
    description:
      "Our Coimbatore facility is equipped with the latest machinery and skilled craftsmen who bring decades of pump manufacturing expertise.",
  },
  {
    icon: Users,
    title: "Customer Focus",
    description:
      "We believe in building lasting relationships through prompt support, honest guidance, and pumps that truly solve our customers' water needs.",
  },
];

export default function AboutPage() {
  return (
    <PageTransition>
      <section className="hero-gradient py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display font-bold text-4xl sm:text-5xl text-white uppercase mb-4">
            About <span className="text-ox-red">OX Pumps</span>
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            A trusted name in water pump manufacturing, delivering quality and reliability
            from the heart of Coimbatore, Tamil Nadu.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeading
                title="Our Story"
                highlight="Story"
                centered={false}
                subtitle="Building India's most trusted pump brand"
              />
              <div className="space-y-4 text-ox-gray-600 leading-relaxed">
                <p>
                  OX Pumps, operating under Baba Engg. Works, has been at the forefront of
                  water pump manufacturing in Coimbatore for over two decades. What started
                  as a small engineering workshop has grown into a recognized brand trusted
                  by farmers, homeowners, and industries across India.
                </p>
                <p>
                  Our ISO 9001:2008 certification reflects our unwavering commitment to
                  quality. From self-priming monobloc pumps to deep borewell submersibles,
                  every product is engineered with premium materials including copper
                  windings and forged brass impellers.
                </p>
                <p>
                  Located in Mylampatti, Coimbatore — the pump manufacturing hub of South
                  India — we combine traditional craftsmanship with modern technology to
                  deliver pumps that truly embody our motto: &ldquo;Fix it, Forget it.&rdquo;
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {milestones.map((item) => (
                <div
                  key={item.label}
                  className="glass-card rounded-2xl p-6 text-center hover:shadow-lg transition-shadow"
                >
                  <p className="font-display font-bold text-3xl text-ox-red mb-1">
                    {item.value}
                  </p>
                  <p className="text-sm font-semibold text-ox-navy">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-ox-gray-50">
        <div className="max-w-7xl mx-auto">
          <SectionHeading title="Our Values" highlight="Values" />
          <div className="grid sm:grid-cols-2 gap-6">
            {values.map((value) => (
              <div
                key={value.title}
                className="glass-card rounded-2xl p-8 hover:shadow-lg transition-shadow"
              >
                <div className="w-14 h-14 rounded-2xl bg-ox-navy flex items-center justify-center mb-4">
                  <value.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-display font-bold text-xl text-ox-navy mb-2">
                  {value.title}
                </h3>
                <p className="text-ox-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <WhyChooseUs />
    </PageTransition>
  );
}
