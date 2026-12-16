import Resenas from "@/components/Resenas";
import { Clock, MapPin, MessageCircle, Phone } from "lucide-react";
import Reserva from "@/components/Reserva";
import { Reveal } from "@/components/anim/Reveal";
import EnVista from "@/components/cr/EnVista";
import Formulario from "@/components/cr/Formulario";
import Hero, { PortatilBloque } from "@/components/ss/Hero";
import { Beneficios, Casos, Cierre, Como, Marcas, Soluciones, Texto, Titulo } from "@/components/ss/Secciones";
import { DIRECCION, MAPA, WA } from "@/lib/site";

const DATOS = [
  { Icono: MessageCircle, t: "WhatsApp · 24 horas, 365 días · +34 696 66 05 98", h: WA },
  { Icono: Phone, t: "Atención telefónica 24 horas, 365 días · +34 623 201 011", h: "tel:+34623201011" },
  { Icono: Clock, t: "Lunes a viernes · 09:30–18:00 (sábados, domingos y festivos cerrado)" },
  { Icono: MapPin, t: DIRECCION, h: MAPA },
  { Icono: MapPin, t: "Aparcamiento público: a pocos metros, C. Blasco de Garay, 61" },
];

export default function Home() {
  return (
    <main className="overflow-x-clip">
      <Hero />
      <PortatilBloque />
      <Marcas />
      <Como />
      <Soluciones />
      <Beneficios />
      <Casos />
      <Resenas />
      <Cierre />

      <section id="cita" className="ss-seccion">
        <Titulo etiqueta="Agendar una cita" sub="Elige el día y la hora que mejor te venga, sin compromiso.">
          Reserva una asesoría <em>de 30 minutos</em>
        </Titulo>
        <div className="ss-calendario"><EnVista alto={520} una><Reserva /></EnVista></div>
      </section>

      <section id="contacto" className="ss-seccion">
        <Titulo etiqueta="Cuéntanos qué ocurre" sub="Indícanos qué proceso quieres automatizar, con qué herramientas lo haces hoy, qué problema tiene y para cuándo lo necesitas.">
          ¿Cuánto tiempo llevas perdiendo <em>con tareas manuales?</em>
        </Titulo>
        <Reveal y={30} blur>
          <div className="ss-contacto">
            <Formulario />
            <div className="space-y-3">
              <ul className="ss-datos">
                {DATOS.map(({ Icono, t, h }) => {
                  const dentro = <><span><Icono size={17} /></span>{t}</>;
                  return <li key={t}>{h ? <a href={h} target={h.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">{dentro}</a> : <div>{dentro}</div>}</li>;
                })}
              </ul>
              <iframe title="Mapa" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=Calle+Joaqu%C3%ADn+Mar%C3%ADa+L%C3%B3pez+26+28015+Madrid&output=embed" className="ss-mapa" />
            </div>
          </div>
        </Reveal>
      </section>

      <Texto />
    </main>
  );
}
