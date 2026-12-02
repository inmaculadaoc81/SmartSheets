// Portada: panel lila con degradado, titular con palabras de distinto peso y el portátil interactivo.
import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import Laptop from "./Laptop";

export default function Hero() {
  return (
    <section id="inicio" className="ss-hero">
      <div className="ss-hero-in">
        <p className="ss-badge ss-ent" style={{ "--d": "0.05s" } as React.CSSProperties}><Sparkles size={13} aria-hidden /> Primera asesoría gratuita <ArrowUpRight size={13} aria-hidden /></p>
        <h1 className="ss-h1" aria-label="Convierte tus procesos en resultados">
          <span aria-hidden className="ss-w a ss-ent" style={{ "--d": "0.12s" } as React.CSSProperties}>Convierte</span>{" "}
          <span aria-hidden className="ss-w b ss-ent" style={{ "--d": "0.22s" } as React.CSSProperties}>tus procesos</span>{" "}
          <span aria-hidden className="ss-w c ss-ent" style={{ "--d": "0.32s" } as React.CSSProperties}>en</span>{" "}
          <span aria-hidden className="ss-w d ss-ent" style={{ "--d": "0.42s" } as React.CSSProperties}>resultados</span>
        </h1>
        <p className="ss-sub ss-ent" style={{ "--d": "0.55s" } as React.CSSProperties}>Automatizamos la facturación, la gestión y los flujos de trabajo de tu empresa, en Excel o en las herramientas que ya usas, o creamos un sistema (ERP) a medida: más productividad, datos más seguros y resultados medibles.</p>
        <div className="ss-botones ss-ent" style={{ "--d": "0.65s" } as React.CSSProperties}>
          <Link href="/#contacto" className="ss-btn ss-negro">Solicita una asesoría <ArrowUpRight size={16} aria-hidden /></Link>
          <Link href="/#soluciones" className="ss-btn ss-blanco">Ver soluciones</Link>
        </div>
      </div>
      <div className="ss-hero-laptop ss-ent" style={{ "--d": "0.8s" } as React.CSSProperties}><Laptop /></div>
    </section>
  );
}
