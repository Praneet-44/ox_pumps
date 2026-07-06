import { products } from "@/data/products";

export default function sitemap() {
  const baseUrl = "https://oxpumps.com";

  const staticPages = ["", "/about", "/products", "/applications", "/certifications", "/contact"];
  const productSlugs = [...new Set(products.map((p) => p.slug))];

  const routes = [
    ...staticPages.map((path) => ({
      url: `${baseUrl}${path}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.8,
    })),
    ...productSlugs.map((slug) => ({
      url: `${baseUrl}/products/${slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.9,
    })),
  ];

  return routes;
}
