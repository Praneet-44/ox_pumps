"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Eye, GitCompare } from "lucide-react";
import type { Product } from "@/data/products";
import PumpModel3D from "@/components/products/PumpModel3D";
import { useComparison } from "@/context/ComparisonContext";
import { useEnquiry } from "@/context/EnquiryContext";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addToCompare, isInCompare } = useComparison();
  const { openEnquiry } = useEnquiry();

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group"
    >
      <div className="glass-card rounded-2xl overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-ox-navy/10 hover:-translate-y-2">
        {/* Image area */}
        <Link href={`/products/${product.slug}?id=${product.id}`} className="block relative">
          <div className="relative h-56 bg-gradient-to-b from-ox-gray-50 to-white overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center pt-4">
              <PumpModel3D
                type={product.pumpType}
                color={product.color}
                accentColor={product.accentColor}
                size="md"
                floating
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
        </Link>

        {/* Content */}
        <div className="p-5">
          <span className="text-xs font-semibold text-ox-red uppercase tracking-wider">
            {product.categoryLabel}
          </span>
          <h3 className="font-display font-bold text-lg text-ox-navy mt-1 mb-2 line-clamp-2 group-hover:text-ox-red transition-colors">
            {product.name}
          </h3>
          <p className="text-sm text-ox-gray-600 line-clamp-2 mb-4">
            {product.description}
          </p>

          <div className="flex items-center gap-2">
            <Link
              href={`/products/${product.slug}?id=${product.id}`}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-ox-navy text-white text-sm font-semibold rounded-lg hover:bg-ox-navy-light transition-colors"
            >
              <Eye className="w-4 h-4" />
              Quick View
            </Link>
            <Link
              href={`/products/${product.slug}?id=${product.id}`}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 border-2 border-ox-red text-ox-red text-sm font-semibold rounded-lg hover:bg-ox-red hover:text-white transition-colors"
            >
              Learn More
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="flex items-center justify-between mt-3 pt-3 border-t border-ox-gray-200">
            <button
              onClick={() => openEnquiry(product.name)}
              className="text-xs font-semibold text-ox-gray-600 hover:text-ox-red transition-colors"
            >
              Get Quote
            </button>
            <button
              onClick={() => addToCompare(product)}
              className={cn(
                "flex items-center gap-1 text-xs font-semibold transition-colors",
                isInCompare(product.id)
                  ? "text-ox-red"
                  : "text-ox-gray-600 hover:text-ox-red"
              )}
            >
              <GitCompare className="w-3.5 h-3.5" />
              Compare
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
