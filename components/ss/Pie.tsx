// Pie claro con enlaces en una fila, redes y la marca enorme y difuminada al fondo, como en la plantilla de referencia.
import Link from "next/link";
import Logo from "./Logo";
import { DIRECCION, MARCA, PRIVACIDAD, REDES, TELEFONO, WA } from "@/lib/site";

const ENLACES: [string, string][] = [["Soluciones", "/#soluciones"], ["Cómo funciona", "/#como-funciona"], ["Beneficios", "/#beneficios"], ["Agendar cita", "/#cita"], ["Blog", "/blog"], ["Contacto", "/#contacto"]];

export default function Pie() {
  return (
    <footer className="ss-pie">
      <div className="ss-pie-in">
        <Link href="/" className="ss-marca" aria-label={MARCA}><Logo size={34} /><span>{MARCA}</span></Link>
        <nav aria-label="Navegación" className="ss-pie-enlaces">{ENLACES.map(([t, h]) => <Link key={t} href={h}>{t}</Link>)}</nav>
        <p className="ss-pie-datos">
          <a href={WA} target="_blank" rel="noopener noreferrer">WhatsApp {TELEFONO}</a> · <a href="tel:+34623201011">Llamar</a> · {DIRECCION}
        </p>
        <ul className="ss-redes" aria-label="Redes sociales">{REDES.map(([n, h]) => <li key={n}><a href={h} target="_blank" rel="noopener noreferrer">{n}</a></li>)}</ul>
        <p className="ss-pie-legal">© {new Date().getFullYear()} {MARCA}. Todos los derechos reservados. · <a href={PRIVACIDAD} target="_blank" rel="noopener noreferrer">Política de privacidad</a></p>
      </div>
      <div className="ss-marca-agua" aria-hidden>smartsheets</div>
    </footer>
  );
}
