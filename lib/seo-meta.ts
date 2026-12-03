// Metadatos de las páginas de blog con la longitud que recomienda Google (título 30-60 caracteres, descripción 70-160).
// El título y la descripción COMPLETOS siguen saliendo en la propia página (H1 y texto): esto solo acorta lo que se ve en los resultados de búsqueda.
const PALABRAS_SUELTAS = new Set(["a", "al", "con", "de", "del", "el", "en", "la", "las", "lo", "los", "o", "para", "por", "que", "sin", "su", "sus", "un", "una", "y", "e", "u"]);

function limpiar(t: string): string {
  return t.replace(/[\s,;:.\-–—]+$/, "").trim();
}

function cerrarPregunta(t: string): string {
  return t.startsWith("¿") && !t.includes("?") ? `${t}?` : t;
}

export function tituloSeo(titulo: string, marca: string, max = 60): string {
  const t = titulo.replace(/\s+/g, " ").trim();
  const completo = `${t} | ${marca}`;
  if (completo.length <= max) return completo;
  const candidatos = [t, cerrarPregunta(limpiar(t.split(/[:?¡!–—]\s/)[0]))];
  for (const c of candidatos) if (c.length >= 30 && c.length <= max) return c;
  const margen = t.startsWith("¿") ? max - 1 : max;
  const corte = t.slice(0, margen + 1);
  const palabras = limpiar(corte.slice(0, corte.lastIndexOf(" ", margen)) || corte.slice(0, margen)).split(" ");
  while (palabras.length > 3 && PALABRAS_SUELTAS.has(palabras[palabras.length - 1].toLowerCase())) palabras.pop();
  return cerrarPregunta(limpiar(palabras.join(" ")));
}

export function descripcionSeo(descripcion: string, max = 160): string {
  const d = (descripcion || "").replace(/\s+/g, " ").trim();
  if (d.length <= max) return d;
  const frases = d.split(/(?<=[.!?])\s+/);
  let acum = "";
  let mejor = "";
  for (const f of frases) {
    acum = acum ? `${acum} ${f}` : f;
    if (acum.length > max) break;
    if (acum.length >= 70) mejor = acum;
  }
  if (mejor) return mejor;
  const corte = d.slice(0, max - 1);
  return limpiar(corte.slice(0, corte.lastIndexOf(" "))) + "…";
}
