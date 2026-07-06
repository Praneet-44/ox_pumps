import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageTransition from "@/components/layout/PageTransition";
import ProductDetailView from "./ProductDetailView";
import { getProductBySlug, getProductsBySlug, products } from "@/data/products";

interface PageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ id?: string }>;
}

export async function generateStaticParams() {
  const slugs = [...new Set(products.map((p) => p.slug))];
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params, searchParams }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const { id } = await searchParams;
  const product = id
    ? products.find((p) => p.id === id) || getProductBySlug(slug)
    : getProductBySlug(slug);

  if (!product) return { title: "Product Not Found" };

  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: `${product.name} | OX Pumps`,
      description: product.description,
    },
  };
}

export default async function ProductDetailPage({ params, searchParams }: PageProps) {
  const { slug } = await params;
  const { id } = await searchParams;

  const slugProducts = getProductsBySlug(slug);
  if (slugProducts.length === 0) notFound();

  const activeProduct = id
    ? slugProducts.find((p) => p.id === id) || slugProducts[0]
    : slugProducts[0];

  return (
    <PageTransition>
      <ProductDetailView slug={slug} initialProductId={activeProduct.id} />
    </PageTransition>
  );
}
