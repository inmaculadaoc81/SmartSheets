/* eslint-disable @next/next/no-img-element -- imágenes de la API del blog */
import Link from "next/link";
import { fechaLarga, type Articulo } from "@/lib/blog";

export default function TarjetaArticulo({ a }: { a: Articulo }) {
  return (
    <article className="cr-art">
      <Link href={`/blog/${a.slug}`} className="flex h-full flex-col">
        {a.image && <img src={a.image} alt={a.imageAlt || a.title} loading="lazy" className="h-48 w-full object-cover" />}
        <div className="flex flex-1 flex-col p-6">
          <span className="cr-cat">{a.category}</span>
          <h2>{a.title}</h2>
          <p>{a.description}</p>
          <span className="cr-fecha">{fechaLarga(a.date)}{a.readingMinutes ? ` · ${Number(a.readingMinutes)} min` : ""} · Leer →</span>
        </div>
      </Link>
    </article>
  );
}
