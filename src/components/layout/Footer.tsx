import Link from "next/link";
import { Mail, Phone, MapPin, Download } from "lucide-react";

const footerLinks = {
  products: [
    { label: "Self Priming Pumps", href: "/products/self-priming-pump" },
    { label: "Centrifugal Pumps", href: "/products/centrifugal-monobloc-pump" },
    { label: "Submersible Pumps", href: "/products/openwell-submersible-pump" },
    { label: "Borewell Pumps", href: "/products/4inch-borewell-pump" },
    { label: "Jet Pumps", href: "/products/jet-pump" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Applications", href: "/applications" },
    { label: "Certifications", href: "/certifications" },
    { label: "Contact Us", href: "/contact" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-ox-navy text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-ox-red rounded-lg flex items-center justify-center">
                <svg viewBox="0 0 40 40" className="w-6 h-6 text-white" fill="currentColor">
                  <path d="M20 5C14 5 10 10 10 16c0 4 2 7 5 9v5h10v-5c3-2 5-5 5-9 0-6-4-11-10-11z" />
                </svg>
              </div>
              <div>
                <span className="font-display font-bold text-lg">OX PUMPS</span>
                <span className="block text-xs text-white/60">ऑक्स पम्प</span>
              </div>
            </div>
            <p className="text-white/70 text-sm leading-relaxed mb-4">
              Leading manufacturer of domestic, agricultural, and industrial water pumps.
              ISO 9001:2008 certified quality you can trust.
            </p>
            <a
              href="/catalog/ox-pumps-catalog.pdf"
              download
              className="inline-flex items-center gap-2 text-sm text-ox-red hover:text-white transition-colors"
            >
              <Download className="w-4 h-4" />
              Download Catalog PDF
            </a>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-display font-bold text-lg mb-4">Products</h4>
            <ul className="space-y-2">
              {footerLinks.products.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 hover:text-ox-red transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-display font-bold text-lg mb-4">Company</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 hover:text-ox-red transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display font-bold text-lg mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-sm text-white/70">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-ox-red" />
                <span>
                  Baba Engg. Works, 2/118-F Rajiv Gandhi Nagar,
                  Mylampatti, Coimbatore - 641062
                </span>
              </li>
              <li>
                <a
                  href="tel:+919944909904"
                  className="flex items-center gap-3 text-sm text-white/70 hover:text-ox-red transition-colors"
                >
                  <Phone className="w-4 h-4 shrink-0 text-ox-red" />
                  +91 99449 09904
                </a>
              </li>
              <li>
                <a
                  href="tel:+917708738001"
                  className="flex items-center gap-3 text-sm text-white/70 hover:text-ox-red transition-colors"
                >
                  <Phone className="w-4 h-4 shrink-0 text-ox-red" />
                  +91 77087 38001
                </a>
              </li>
              <li>
                <a
                  href="mailto:oxpumps@gmail.com"
                  className="flex items-center gap-3 text-sm text-white/70 hover:text-ox-red transition-colors"
                >
                  <Mail className="w-4 h-4 shrink-0 text-ox-red" />
                  oxpumps@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/50">
            © {new Date().getFullYear()} OX Pumps. All rights reserved.
          </p>
          <p className="text-sm text-white/50">
            ISO 9001:2008 Certified Company
          </p>
        </div>
      </div>
    </footer>
  );
}
