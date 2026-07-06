"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ZoomIn, X, ChevronLeft, ChevronRight } from "lucide-react";
import PumpModel3D from "@/components/products/PumpModel3D";
import type { Product } from "@/data/products";

interface ImageGalleryProps {
  product: Product;
}

export default function ImageGallery({ product }: ImageGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);

  const views = [
    { label: "Front View", type: product.pumpType },
    { label: "Side View", type: product.pumpType },
    { label: "Detail View", type: product.pumpType },
    { label: "Installation", type: product.pumpType },
  ];

  const next = () => setActiveIndex((i) => (i + 1) % views.length);
  const prev = () => setActiveIndex((i) => (i - 1 + views.length) % views.length);

  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="font-display font-bold text-3xl text-ox-navy mb-8 text-center">
          Product Gallery
        </h2>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Main view */}
          <div className="relative">
            <div
              className="glass-card rounded-2xl h-80 lg:h-96 flex items-center justify-center cursor-pointer group overflow-hidden"
              onClick={() => setZoomOpen(true)}
            >
              <PumpModel3D
                type={product.pumpType}
                color={product.color}
                accentColor={product.accentColor}
                size="lg"
                floating
              />
              <div className="absolute inset-0 bg-ox-navy/0 group-hover:bg-ox-navy/10 transition-colors flex items-center justify-center">
                <ZoomIn className="w-10 h-10 text-white opacity-0 group-hover:opacity-100 transition-opacity drop-shadow-lg" />
              </div>
            </div>
            <div className="flex items-center justify-between mt-4">
              <button onClick={prev} className="p-2 rounded-lg hover:bg-ox-gray-100 transition-colors">
                <ChevronLeft className="w-5 h-5" />
              </button>
              <span className="text-sm font-semibold text-ox-gray-600">
                {views[activeIndex].label}
              </span>
              <button onClick={next} className="p-2 rounded-lg hover:bg-ox-gray-100 transition-colors">
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Thumbnails */}
          <div className="grid grid-cols-2 gap-4">
            {views.map((view, i) => (
              <button
                key={view.label}
                onClick={() => setActiveIndex(i)}
                className={`glass-card rounded-xl h-40 flex flex-col items-center justify-center transition-all ${
                  activeIndex === i
                    ? "ring-2 ring-ox-red shadow-lg"
                    : "hover:shadow-md"
                }`}
              >
                <PumpModel3D
                  type={view.type as Product["pumpType"]}
                  color={product.color}
                  accentColor={product.accentColor}
                  size="sm"
                />
                <span className="text-xs font-semibold text-ox-gray-600 mt-2">
                  {view.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Zoom modal */}
      <AnimatePresence>
        {zoomOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setZoomOpen(false)}
              className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
            >
              <button
                onClick={() => setZoomOpen(false)}
                className="absolute top-6 right-6 p-2 text-white hover:bg-white/10 rounded-lg"
              >
                <X className="w-8 h-8" />
              </button>
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.8 }}
                onClick={(e) => e.stopPropagation()}
              >
                <PumpModel3D
                  type={product.pumpType}
                  color={product.color}
                  accentColor={product.accentColor}
                  size="xl"
                  rotating
                />
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
