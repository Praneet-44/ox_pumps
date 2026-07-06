import type { Metadata } from "next";
import PageTransition from "@/components/layout/PageTransition";
import SectionHeading from "@/components/ui/SectionHeading";
import { Award, Shield, CheckCircle, FileCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Certifications",
  description:
    "OX Pumps is an ISO 9001:2008 certified water pump manufacturer. View our quality certifications and compliance standards.",
};

const certifications = [
  {
    icon: Award,
    title: "ISO 9001:2008",
    subtitle: "Quality Management System",
    description:
      "Our manufacturing processes are certified under ISO 9001:2008, ensuring consistent quality management across all stages of production — from raw material sourcing to final product testing.",
    highlights: [
      "Documented quality procedures",
      "Regular internal audits",
      "Continuous improvement processes",
      "Customer satisfaction focus",
    ],
  },
  {
    icon: Shield,
    title: "Quality Assurance",
    subtitle: "In-House Testing",
    description:
      "Every pump undergoes comprehensive performance testing including head, discharge, power consumption, and endurance tests before leaving our facility.",
    highlights: [
      "Performance testing lab",
      "Motor winding tests",
      "Pressure testing",
      "Noise level verification",
    ],
  },
  {
    icon: FileCheck,
    title: "Material Compliance",
    subtitle: "Premium Components",
    description:
      "We use only certified materials including ISI-marked copper windings, forged brass impellers, and high-grade cast iron bodies in our pump manufacturing.",
    highlights: [
      "Copper winding certification",
      "Brass impeller quality checks",
      "Cast iron grade verification",
      "BIS compliant components",
    ],
  },
  {
    icon: CheckCircle,
    title: "Product Warranty",
    subtitle: "Customer Protection",
    description:
      "All OX Pumps products come with manufacturer warranty covering defects in materials and workmanship, backed by our dedicated service network.",
    highlights: [
      "Manufacturing warranty",
      "Spare parts availability",
      "Technical support",
      "After-sales service",
    ],
  },
];

export default function CertificationsPage() {
  return (
    <PageTransition>
      <section className="hero-gradient py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-ox-red/20 mb-6">
            <Award className="w-10 h-10 text-ox-red" />
          </div>
          <h1 className="font-display font-bold text-4xl sm:text-5xl text-white uppercase mb-4">
            Our <span className="text-ox-red">Certifications</span>
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            ISO 9001:2008 certified manufacturing with rigorous quality standards
            you can trust.
          </p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            title="Quality & Compliance"
            highlight="Compliance"
            subtitle="Committed to the highest standards in pump manufacturing"
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {certifications.map((cert) => (
              <div
                key={cert.title}
                className="glass-card rounded-2xl p-8 hover:shadow-xl transition-shadow"
              >
                <div className="flex items-start gap-5 mb-4">
                  <div className="w-16 h-16 rounded-2xl bg-ox-navy flex items-center justify-center shrink-0">
                    <cert.icon className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-2xl text-ox-navy">
                      {cert.title}
                    </h3>
                    <p className="text-ox-red font-semibold text-sm">{cert.subtitle}</p>
                  </div>
                </div>
                <p className="text-ox-gray-600 leading-relaxed mb-4">
                  {cert.description}
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {cert.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-sm text-ox-gray-600"
                    >
                      <CheckCircle className="w-4 h-4 text-ox-red shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-ox-navy">
        <div className="max-w-3xl mx-auto text-center">
          <div className="glass-card-dark rounded-2xl p-10">
            <Award className="w-16 h-16 text-ox-red mx-auto mb-4" />
            <h2 className="font-display font-bold text-2xl text-white mb-2">
              ISO 9001:2008 Certified Company
            </h2>
            <p className="text-white/70">
              Baba Engg. Works (OX Pumps) maintains ISO 9001:2008 certification
              for our quality management system, demonstrating our commitment to
              delivering pumps that meet international quality standards.
            </p>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
