"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, Send } from "lucide-react";
import { useEnquiry } from "@/context/EnquiryContext";
import { products } from "@/data/products";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/products", label: "Products", hasDropdown: true },
  { href: "/applications", label: "Applications" },
  { href: "/certifications", label: "Certifications" },
  { href: "/contact", label: "Contact Us" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const pathname = usePathname();
  const { openEnquiry } = useEnquiry();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setProductsOpen(false);
  }, [pathname]);

  const uniqueSlugs = [...new Map(products.map((p) => [p.slug, p])).values()];

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-300",
        isScrolled ? "shadow-lg shadow-ox-navy/10" : ""
      )}
    >
      <nav
        className={cn(
          "bg-white transition-all duration-300",
          isScrolled ? "py-2" : "py-3"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative w-12 h-12 bg-ox-red rounded-lg flex items-center justify-center shadow-lg group-hover:shadow-ox-red/30 transition-shadow">
                <svg viewBox="0 0 40 40" className="w-8 h-8 text-white" fill="currentColor">
                  <path d="M20 5C14 5 10 10 10 16c0 4 2 7 5 9v5h10v-5c3-2 5-5 5-9 0-6-4-11-10-11zm-3 14c-1.5 0-2.5-1-2.5-2.5S15.5 14 17 14s2.5 1 2.5 2.5S18.5 19 17 19zm6 0c-1.5 0-2.5-1-2.5-2.5S21.5 14 23 14s2.5 1 2.5 2.5S24.5 19 23 19z" />
                  <path d="M8 32h24v3H8z" opacity="0.8" />
                </svg>
              </div>
              <div>
                <span className="font-display font-bold text-xl text-ox-navy tracking-tight">
                  OX PUMPS
                </span>
                <span className="block text-xs text-ox-gray-600">ऑक्स पम्प</span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <div key={link.href} className="relative group">
                  {link.hasDropdown ? (
                    <>
                      <button
                        className={cn(
                          "flex items-center gap-1 px-4 py-2 text-sm font-semibold uppercase tracking-wide transition-colors",
                          pathname.startsWith("/products")
                            ? "text-ox-red"
                            : "text-ox-gray-800 hover:text-ox-red"
                        )}
                      >
                        {link.label}
                        <ChevronDown className="w-4 h-4" />
                      </button>
                      <div className="absolute top-full left-0 pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                        <div className="glass-card rounded-xl py-2 min-w-[260px] shadow-xl">
                          {uniqueSlugs.map((product) => (
                            <Link
                              key={product.slug}
                              href={`/products/${product.slug}`}
                              className="block px-4 py-2.5 text-sm text-ox-gray-800 hover:bg-ox-red/5 hover:text-ox-red transition-colors"
                            >
                              {product.categoryLabel}
                            </Link>
                          ))}
                          <Link
                            href="/products"
                            className="block px-4 py-2.5 text-sm font-semibold text-ox-red border-t border-ox-gray-200 mt-1"
                          >
                            View All Products →
                          </Link>
                        </div>
                      </div>
                    </>
                  ) : (
                    <Link
                      href={link.href}
                      className={cn(
                        "relative px-4 py-2 text-sm font-semibold uppercase tracking-wide transition-colors",
                        pathname === link.href
                          ? "text-ox-red"
                          : "text-ox-gray-800 hover:text-ox-red"
                      )}
                    >
                      {link.label}
                      {pathname === link.href && (
                        <motion.div
                          layoutId="nav-underline"
                          className="absolute bottom-0 left-4 right-4 h-0.5 bg-ox-red"
                        />
                      )}
                    </Link>
                  )}
                </div>
              ))}
            </div>

            {/* CTA + Mobile toggle */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => openEnquiry()}
                className="hidden sm:flex btn-primary text-sm !py-2.5 !px-5"
              >
                <Send className="w-4 h-4" />
                Enquiry Now
              </button>
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden p-2 text-ox-navy hover:bg-ox-gray-100 rounded-lg transition-colors"
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-ox-gray-200 overflow-hidden"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link) => (
                <div key={link.href}>
                  {link.hasDropdown ? (
                    <>
                      <button
                        onClick={() => setProductsOpen(!productsOpen)}
                        className="flex items-center justify-between w-full px-4 py-3 text-sm font-semibold uppercase text-ox-gray-800 hover:bg-ox-gray-50 rounded-lg"
                      >
                        {link.label}
                        <ChevronDown
                          className={cn("w-4 h-4 transition-transform", productsOpen && "rotate-180")}
                        />
                      </button>
                      {productsOpen && (
                        <div className="pl-4 space-y-1">
                          {uniqueSlugs.map((product) => (
                            <Link
                              key={product.slug}
                              href={`/products/${product.slug}`}
                              className="block px-4 py-2 text-sm text-ox-gray-600 hover:text-ox-red"
                            >
                              {product.categoryLabel}
                            </Link>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <Link
                      href={link.href}
                      className={cn(
                        "block px-4 py-3 text-sm font-semibold uppercase rounded-lg transition-colors",
                        pathname === link.href
                          ? "text-ox-red bg-ox-red/5"
                          : "text-ox-gray-800 hover:bg-ox-gray-50"
                      )}
                    >
                      {link.label}
                    </Link>
                  )}
                </div>
              ))}
              <button
                onClick={() => openEnquiry()}
                className="w-full btn-primary mt-4"
              >
                <Send className="w-4 h-4" />
                Enquiry Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
