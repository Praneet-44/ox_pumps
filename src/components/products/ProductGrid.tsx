"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { products, categoryFilters, type ProductCategory } from "@/data/products";
import ProductCard from "@/components/products/ProductCard";

interface ProductGridProps {
  showFilters?: boolean;
  limit?: number;
}

export default function ProductGrid({ showFilters = true, limit }: ProductGridProps) {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const filtered = products.filter((p) => {
    const matchesSearch =
      search === "" ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.categoryLabel.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase());
    const matchesFilter =
      activeFilter === "all" || p.category === (activeFilter as ProductCategory);
    return matchesSearch && matchesFilter;
  });

  const displayed = limit ? filtered.slice(0, limit) : filtered;

  return (
    <div>
      {showFilters && (
        <div className="mb-8 space-y-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-ox-gray-600" />
              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-12 pr-10 py-3 rounded-xl border border-ox-gray-200 focus:border-ox-red focus:ring-2 focus:ring-ox-red/20 outline-none transition-all"
              />
              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-ox-gray-600 hover:text-ox-red"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            <SlidersHorizontal className="w-4 h-4 text-ox-gray-600 shrink-0" />
            {categoryFilters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${
                  activeFilter === filter.id
                    ? "bg-ox-red text-white shadow-lg shadow-ox-red/25"
                    : "bg-ox-gray-100 text-ox-gray-600 hover:bg-ox-gray-200"
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {displayed.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16"
        >
          <p className="text-ox-gray-600 text-lg">No products found matching your criteria.</p>
          <button
            onClick={() => {
              setSearch("");
              setActiveFilter("all");
            }}
            className="mt-4 text-ox-red font-semibold hover:underline"
          >
            Clear filters
          </button>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {displayed.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      )}

      {limit && filtered.length > limit && (
        <div className="text-center mt-10">
          <Link href="/products" className="btn-primary">
            View All Products
          </Link>
        </div>
      )}
    </div>
  );
}
