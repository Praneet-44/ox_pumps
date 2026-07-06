"use client";

import { useState } from "react";
import ProductHero from "@/components/product-detail/ProductHero";
import TechnicalSpecs from "@/components/product-detail/TechnicalSpecs";
import ProductFeatures from "@/components/product-detail/ProductFeatures";
import ProductApplications from "@/components/product-detail/ProductApplications";
import ImageGallery from "@/components/product-detail/ImageGallery";
import RelatedProducts from "@/components/product-detail/RelatedProducts";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import { getProductById, getProductsBySlug, getRelatedProducts } from "@/data/products";

interface ProductDetailViewProps {
  slug: string;
  initialProductId: string;
}

export default function ProductDetailView({ slug, initialProductId }: ProductDetailViewProps) {
  const slugProducts = getProductsBySlug(slug);
  const [activeId, setActiveId] = useState(initialProductId);
  const product = getProductById(activeId) || slugProducts[0];
  const related = getRelatedProducts(product);

  return (
    <>
      <ProductHero
        product={product}
        variants={slugProducts.length > 1 ? slugProducts : undefined}
        activeVariant={activeId}
        onVariantChange={setActiveId}
      />
      <TechnicalSpecs product={product} />
      <ProductFeatures />
      <ProductApplications applications={product.applications} />
      <ImageGallery product={product} />
      <RelatedProducts products={related} />
      <WhyChooseUs />
    </>
  );
}
