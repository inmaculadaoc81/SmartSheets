import type { MetadataRoute } from "next";
import { listaSegura } from "@/lib/blog";
import { SITE_URL } from "@/lib/site";

export const revalidate = 900;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articulos = await listaSegura();
  return [
    { url: `${SITE_URL}/` },
    { url: `${SITE_URL}/blog` },
    ...articulos.map((a) => ({ url: `${SITE_URL}/blog/${a.slug}`, lastModified: String(a.updated || a.date).slice(0, 10) })),
  ];
}
