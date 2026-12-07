// Portada: titular corto + datos de contacto a la izquierda y el formulario de consulta en un marco de cristal oscuro a la derecha.
// El portátil interactivo vive justo debajo (PortatilBloque), como primera sección.
import { Clock, MapPin, MessageCircle, Phone, Sparkles, Star } from "lucide-react";
import FormularioPortada from "@/components/FormularioPortada";
import { DIRECCION, MAPA, WA, PRIVACIDAD } from "@/lib/site";
import Laptop from "./Laptop";

type Dato = { Icono: typeof Star; t: string; h?: string; ancho?: boolean };
const DATOS: Dato[] = [
  { Icono: MessageCircle, t: "WhatsApp · +34 696 66 05 98", h: WA },
  { Icono: Phone, t: "Atención 24 horas, 365 días", h: "tel:+34623201011" },
  { Icono: Phone, t: "+34 623 201 011", h: "tel:+34623201011" },
  { Icono: Clock, t: "Lunes a viernes · 09:30–18:00" },
  { Icono: MapPin, t: DIRECCION, h: MAPA, ancho: true },
  { Icono: Star, t: "Ver reseñas en Google", h: MAPA, ancho: true },
];

const d = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;

export default function Hero() {
  return (
    <section id="inicio" className="ss-hero ss-hero2">
      <div className="ss-orbe a" aria-hidden /><div className="ss-orbe b" aria-hidden />
      <div className="ss-hero2-in">
        <div className="ss-hero2-izq">
          <p className="ss-badge ss-ent" style={d(0.05)}><Sparkles size={13} aria-hidden /> Primera asesoría gratuita</p>
          <h1 className="ss-h1 ss-h1-corto">
            <span className="sr-only">Automatización de procesos y Excel. </span>
            <span aria-hidden className="ss-w a ss-ent" style={d(0.12)}>Menos tareas,</span>{" "}
            <span aria-hidden className="ss-w b ss-ent" style={d(0.28)}>más tiempo</span>{" "}
            <span aria-hidden className="ss-w c ss-ent" style={d(0.42)}>para</span>{" "}
            <span aria-hidden className="ss-w d ss-ent" style={d(0.5)}>crecer</span>
          </h1>
          <p className="ss-sub2h ss-ent" style={d(0.6)}>Escríbenos o reserva una asesoría gratuita de 30 minutos y vemos qué puedes automatizar.</p>
          <ul className="ss-tarjetas">
            {DATOS.map(({ Icono, t, h, ancho }, i) => {
              const dentro = <><span className="ss-ico"><Icono size={17} aria-hidden /></span><span>{t}</span></>;
              return (
                <li key={t} className={`ss-ent${ancho ? " ancho" : ""}`} style={d(0.7 + i * 0.07)}>
                  {h
                    ? <a href={h} {...(h.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="ss-tarjeta">{dentro}</a>
                    : <span className="ss-tarjeta">{dentro}</span>}
                </li>
              );
            })}
          </ul>
        </div>
        <div className="ss-cristal ss-ent" style={d(0.5)}><FormularioPortada cita="#cita" privacidad={PRIVACIDAD} /></div>
      </div>
    </section>
  );
}

/** El portátil interactivo con el bot, como primera sección bajo la portada. */
export function PortatilBloque() {
  return (
    <section className="ss-portatil" aria-label="Demostración de automatización">
      <div className="ss-hero-laptop"><Laptop /></div>
    </section>
  );
}
