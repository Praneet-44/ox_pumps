"use client";

import { motion } from "framer-motion";
import { Download, Send } from "lucide-react";
import WaterSplash from "@/components/ui/WaterSplash";
import PumpModel3D from "@/components/products/PumpModel3D";
import { useEnquiry } from "@/context/EnquiryContext";
import type { Product } from "@/data/products";

interface ProductHeroProps {
  product: Product;
  variants?: Product[];
  activeVariant?: string;
  onVariantChange?: (id: string) => void;
}

export default function ProductHero({
  product,
  variants,
  activeVariant,
  onVariantChange,
}: ProductHeroProps) {
  const { openEnquiry } = useEnquiry();

  return (
    <section className="relative hero-gradient min-h-[70vh] flex items-center overflow-hidden">
      <WaterSplash intensity="medium" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 bg-ox-red/20 text-ox-red text-sm font-semibold rounded-full mb-4">
              {product.categoryLabel}
            </span>
            <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-white uppercase leading-tight mb-4">
              {product.name}
            </h1>
            <p className="text-white/70 text-lg mb-6 max-w-lg leading-relaxed">
              {product.description}
            </p>

            {variants && variants.length > 1 && (
              <div className="mb-6">
                <p className="text-white/60 text-sm mb-2 font-semibold">Available Models:</p>
                <div className="flex flex-wrap gap-2">
                  {variants.map((v) => (
                    <button
                      key={v.id}
                      onClick={() => onVariantChange?.(v.id)}
                      className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                        activeVariant === v.id
                          ? "bg-ox-red text-white"
                          : "bg-white/10 text-white hover:bg-white/20"
                      }`}
                    >
                      {v.shortName}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex flex-wrap gap-4">
              <a
                href="/catalog/ox-pumps-catalog.pdf"
                download
                className="btn-secondary"
              >
                <Download className="w-5 h-5" />
                Download Brochure
              </a>
              <button
                onClick={() => openEnquiry(product.name)}
                className="btn-primary"
              >
                <Send className="w-5 h-5" />
                Enquiry Now
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex justify-center"
          >
            <PumpModel3D
              type={product.pumpType}
              color={product.color}
              accentColor={product.accentColor}
              size="xl"
              rotating
              floating
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
