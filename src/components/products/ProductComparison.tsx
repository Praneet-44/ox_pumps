"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, GitCompare } from "lucide-react";
import { useComparison } from "@/context/ComparisonContext";
import Link from "next/link";

export default function ProductComparison() {
  const { comparedProducts, removeFromCompare, clearCompare, isOpen, setIsOpen } =
    useComparison();

  if (comparedProducts.length === 0) return null;

  return (
    <>
      {/* Floating compare bar */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-24 right-6 z-40 flex items-center gap-2 bg-ox-navy text-white px-5 py-3 rounded-full shadow-xl hover:bg-ox-navy-light transition-colors"
      >
        <GitCompare className="w-5 h-5" />
        <span className="font-semibold text-sm">Compare ({comparedProducts.length})</span>
      </motion.button>

      {/* Comparison panel */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/50 z-50"
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25 }}
              className="fixed bottom-0 left-0 right-0 z-50 bg-white rounded-t-2xl shadow-2xl max-h-[80vh] overflow-auto"
            >
              <div className="sticky top-0 bg-white border-b border-ox-gray-200 px-6 py-4 flex items-center justify-between">
                <h3 className="font-display font-bold text-xl text-ox-navy">
                  Product Comparison
                </h3>
                <div className="flex items-center gap-3">
                  <button
                    onClick={clearCompare}
                    className="text-sm text-ox-gray-600 hover:text-ox-red"
                  >
                    Clear All
                  </button>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-2 hover:bg-ox-gray-100 rounded-lg"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="p-6 overflow-x-auto">
                <table className="w-full min-w-[600px]">
                  <thead>
                    <tr>
                      <th className="text-left p-3 text-sm font-semibold text-ox-gray-600">
                        Specification
                      </th>
                      {comparedProducts.map((p) => (
                        <th key={p.id} className="p-3 text-left">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="font-display font-bold text-sm text-ox-navy">
                                {p.shortName}
                              </p>
                              <Link
                                href={`/products/${p.slug}?id=${p.id}`}
                                className="text-xs text-ox-red hover:underline"
                              >
                                View Details
                              </Link>
                            </div>
                            <button
                              onClick={() => removeFromCompare(p.id)}
                              className="text-ox-gray-400 hover:text-ox-red"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { label: "Category", key: "categoryLabel" as const },
                      { label: "Motor Capacity", key: "motorCapacity" as const, nested: "specs" },
                      { label: "Speed", key: "speed" as const, nested: "specs" },
                      { label: "Head Range", key: "headRange" as const, nested: "specs" },
                      { label: "Discharge", key: "discharge" as const, nested: "specs" },
                      { label: "Pipe Size", key: "pipeSize" as const, nested: "specs" },
                      { label: "Suction Lift", key: "suctionLift" as const, nested: "specs" },
                    ].map((row) => (
                      <tr key={row.label} className="border-t border-ox-gray-100">
                        <td className="p-3 text-sm font-semibold text-ox-gray-600">
                          {row.label}
                        </td>
                        {comparedProducts.map((p) => (
                          <td key={p.id} className="p-3 text-sm text-ox-gray-800">
                            {row.nested === "specs"
                              ? p.specs[row.key as keyof typeof p.specs]
                              : row.key === "categoryLabel"
                              ? p.categoryLabel
                              : ""}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
