import { Shield, Mail, Phone } from "lucide-react";

export default function TopBar() {
  return (
    <div className="bg-ox-navy-dark text-white text-xs sm:text-sm py-2 px-4">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Shield className="w-4 h-4 text-ox-red shrink-0" />
          <span className="font-medium tracking-wide">AN ISO 9001:2008 CERTIFIED COMPANY</span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
          <a
            href="mailto:oxpumps@gmail.com"
            className="flex items-center gap-1.5 hover:text-ox-red transition-colors"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>oxpumps@gmail.com</span>
          </a>
          <a
            href="tel:+919944909904"
            className="flex items-center gap-1.5 hover:text-ox-red transition-colors"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>+91 99449 09904</span>
          </a>
          <a
            href="tel:+917708738001"
            className="flex items-center gap-1.5 hover:text-ox-red transition-colors hidden sm:flex"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>+91 77087 38001</span>
          </a>
        </div>
      </div>
    </div>
  );
}
