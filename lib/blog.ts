// Los artículos no viven en este repositorio: los publica el agente SEO de Kelatos y se leen de su API pública (solo lectura, sin claves).
import { Marked } from "marked";

const API = (process.env.KELATOS_BLOG_API || "https://db.affirmatechnology.com/kelatos-api/publico/blog").replace(/\/$/, "");
const ORG = process.env.BLOG_ORG || "smartsheets";

export interface Articulo {
  slug: string; title: string; description: string; category: string; date: string; updated?: string;
  readingMinutes?: string | number; image?: string; imageAlt?: string; imageCredit?: string; body?: string;
}

async function pedir<T>(ruta: string): Promise<T | null> {
  const r = await fetch(`${API}${ruta}?org=${encodeURIComponent(ORG)}`, { headers: { Accept: "application/json" }, next: { revalidate: 600 }, signal: AbortSignal.timeout(8000) });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`La API del blog respondió ${r.status}`);
  return (await r.json()) as T;
}

/** Artículos publicados. Lanza si la API no responde, para que se siga sirviendo la última copia. */
export async function listaArticulos(): Promise<Articulo[]> {
  const j = await pedir<{ posts?: Articulo[] }>("");
  return (j?.posts ?? []).filter((p) => p?.slug && p.title);
}

/** Como listaArticulos, pero sin lanzar: para el mapa del sitio y el momento de compilar. */
export async function listaSegura(): Promise<Articulo[]> {
  try { return await listaArticulos(); } catch { return []; }
}

export async function articulo(slug: string): Promise<Articulo | null> {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return null;
  const j = await pedir<{ post?: Articulo }>(`/${slug}`);
  return j?.post?.body ? j.post : null;
}

// El HTML escrito dentro del artículo se descarta: solo texto y Markdown.
const marked = new Marked({ gfm: true, breaks: false, renderer: { html: () => "" } });

export function aHtml(md: string): string {
  return (marked.parse(md || "") as string)
    .replace(/<a href="(https?:\/\/[^"]+)"/g, '<a rel="noopener" target="_blank" href="$1"')
    .replace(/href="(?!https?:|\/|#|mailto:|tel:)[^"]*"/g, 'href="#"')
    .replace(/<h1>/g, "<h2>").replace(/<\/h1>/g, "</h2>");
}

export const fechaLarga = (iso: string) => new Date(`${String(iso).slice(0, 10)}T12:00:00Z`).toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
