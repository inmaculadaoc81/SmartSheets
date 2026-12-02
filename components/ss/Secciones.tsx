/* eslint-disable @next/next/no-img-element -- logos pequeños y fijos */
// Secciones de la portada con el estilo de la plantilla de referencia: etiqueta pequeña, titular grande y ligero, tarjetas suaves sobre gris y lila.
import type { ReactNode } from "react";
import Link from "next/link";
import {
  ArrowUpRight, Boxes, BookOpen, Check, ChevronsUp, Clock, Code2, Cog, Database, FileSpreadsheet, LayoutDashboard, Lightbulb, MapPin, Plug, ShieldCheck, Sparkles, Star, Target, Zap,
} from "lucide-react";
import { Reveal } from "@/components/anim/Reveal";
import Carrusel, { type Caso } from "./Carrusel";
import { MAPA } from "@/lib/site";

export function Titulo({ icono, etiqueta, children, sub, className = "" }: { icono?: ReactNode; etiqueta: string; children: ReactNode; sub?: string; className?: string }) {
  return (
    <Reveal y={26} blur className={`ss-titulo ${className}`}>
      <p className="ss-etiqueta">{icono}{etiqueta}</p>
      <h2 className="ss-h2">{children}</h2>
      {sub && <p className="ss-sub2">{sub}</p>}
    </Reveal>
  );
}

/* ───────── herramientas ───────── */
const LOGOS: [string, string][] = [
  ["excel", "Excel"], ["sheets", "Google Sheets"], ["outlook", "Outlook"], ["gmail", "Gmail"], ["drive", "Google Drive"], ["hubspot", "HubSpot"], ["teams", "Teams"], ["slack", "Slack"],
  ["whatsapp", "WhatsApp"], ["n8n", "n8n"], ["zapier", "Zapier"], ["airtable", "Airtable"], ["notion", "Notion"], ["stripe", "Stripe"], ["shopify", "Shopify"], ["wordpress", "WordPress"],
];
export function Marcas() {
  return (
    <section className="ss-marcas" aria-label="Herramientas">
      <Reveal y={18} blur><p className="ss-marcas-t">Trabajamos con Excel y con las herramientas que ya usas</p></Reveal>
      <div className="ss-ventana">
        <div className="ss-cinta">
          {[0, 1].map((c) => (
            <ul key={c} aria-hidden={c === 1}>
              {LOGOS.map(([id, n]) => <li key={id}><img src={`/herramientas/${id}.png`} alt={n} width={22} height={22} decoding="async" /><span>{n}</span></li>)}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────── cómo funciona ───────── */
const PASOS = [
  { t: "Cuéntanos tu necesidad", d: "Analizamos tu caso y objetivos." },
  { t: "Diseñamos la solución", d: "Desarrollamos la automatización." },
  { t: "Implementamos", d: "Te acompañamos en todo el proceso." },
  { t: "Obtienes resultados", d: "Más tiempo, más control, más valor." },
];
function Montaje() {
  return (
    <div className="ss-montaje" aria-hidden>
      <div className="ss-mc morada">
        <small>Horas recuperadas</small><strong>12 h</strong>
        <svg viewBox="0 0 120 36"><path d="M2 30 C20 28 30 20 48 22 S80 8 118 4" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" /></svg>
        <i className="ss-tag">Ejemplo</i>
      </div>
      <div className="ss-mc donut">
        <svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="38" fill="none" stroke="#ece6ff" strokeWidth="11" /><circle cx="50" cy="50" r="38" fill="none" stroke="#7b4dff" strokeWidth="11" strokeLinecap="round" strokeDasharray="180 239" transform="rotate(-90 50 50)" /></svg>
        <b>75%</b><small>tareas automatizadas</small>
      </div>
      <div className="ss-mc centro">
        <small>Errores manuales</small><strong>−80%</strong><em>respecto al proceso manual</em>
        <div className="ss-dos"><span className="v" /><span className="n" /></div>
      </div>
      <div className="ss-mc oscura">
        <small>Flujo · Facturación</small>
        {["Leer los pedidos", "Emitir la factura", "Enviarla al cliente"].map((t) => <p key={t}><Check size={12} /> {t}</p>)}
      </div>
      <div className="ss-mc mini"><small>Facturas del mes</small><strong>Enviadas</strong><i className="ss-punto" /></div>
    </div>
  );
}
export function Como() {
  return (
    <section id="como-funciona" className="ss-seccion">
      <Titulo icono={<BookOpen size={13} aria-hidden />} etiqueta="Cómo funciona" sub="Un proceso simple y efectivo, de la primera conversación a tus procesos trabajando solos.">
        Cómo funciona <em>SmartSheets</em>
      </Titulo>
      <Reveal y={40} blur><Montaje /></Reveal>
      <p className="ss-nota">Ejemplos con datos inventados, para ilustrar cómo se ve el resultado.</p>
      <ol className="ss-pasos">
        {PASOS.map((p, i) => (
          <Reveal as="li" key={p.t} y={26} blur delay={i * 0.08}>
            <span className="ss-num">0{i + 1}</span>
            <h3>{p.t}</h3>
            <p>{p.d}</p>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

/* ───────── soluciones ───────── */
const Mini = ({ children, className = "" }: { children: ReactNode; className?: string }) => <div className={`ss-mini ${className}`} aria-hidden>{children}</div>;
const SOLUCIONES: { Icono: typeof Cog; t: string; d: string; v: ReactNode }[] = [
  {
    Icono: Cog, t: "Automatización de procesos", d: "Facturación, pedidos, altas de clientes y tareas repetitivas, sin copiar y pegar.",
    v: <Mini>{["Leer los pedidos", "Emitir la factura", "Enviarla al cliente"].map((x, i) => <p key={x} className="paso"><span className={i < 2 ? "ok" : ""}>{i < 2 ? <Check size={11} /> : ""}</span>{x}</p>)}</Mini>,
  },
  {
    Icono: Database, t: "Gestión y análisis de datos", d: "Convierte los datos de tus hojas y herramientas en información útil y visual.",
    v: <Mini><div className="chips"><i>Madrid</i><i className="on">2026</i><i>Ventas</i></div>{[["Zona norte", "1.240"], ["Zona sur", "980"], ["Online", "1.512"]].map(([a, b], i) => <p key={a} className={`fila ${i === 2 ? "res" : ""}`}><span>{a}</span><b>{b}</b></p>)}</Mini>,
  },
  {
    Icono: LayoutDashboard, t: "Dashboards interactivos", d: "Visualiza el rendimiento de tu negocio en tiempo real.",
    v: <Mini><div className="barras">{[40, 62, 50, 78, 66, 92].map((h, i) => <span key={i} style={{ height: `${h}%` }} className={i === 5 ? "on" : ""} />)}</div></Mini>,
  },
  {
    Icono: Code2, t: "Excel, macros y VBA", d: "Automatizaciones a medida dentro de tus hojas de cálculo.",
    v: <Mini className="codigo"><p><i>Sub</i> LimpiarDatos()</p><p>&nbsp;&nbsp;Call QuitarDuplicados</p><p>&nbsp;&nbsp;Call Totales</p><p><i>End Sub</i></p></Mini>,
  },
  {
    Icono: Plug, t: "Integración de herramientas", d: "Conectamos Excel, tu facturación, el correo y el resto de tus herramientas.",
    v: <Mini className="integra">{["excel", "outlook", "hubspot", "sheets"].map((x) => <span key={x}><img src={`/herramientas/${x}.png`} alt="" width={24} height={24} /></span>)}</Mini>,
  },
  {
    Icono: Boxes, t: "ERP y herramientas a medida", d: "Si ningún programa encaja con tu forma de trabajar, creamos uno personalizado: facturación, clientes, stock y lo que necesites.",
    v: <Mini className="modulos">{["Facturación", "Clientes", "Pedidos", "Stock"].map((x, i) => <span key={x} className={i === 0 ? "on" : ""}>{x}</span>)}</Mini>,
  },
];
export function Soluciones() {
  return (
    <section id="soluciones" className="ss-seccion">
      <Titulo icono={<Sparkles size={13} aria-hidden />} etiqueta="Soluciones" sub="Diseñamos soluciones a medida, en Excel, en tus herramientas actuales o en un sistema propio, para optimizar tu negocio.">
        Automatiza. Simplifica. <em>Crece.</em>
      </Titulo>
      <ul className="ss-soluciones">
        {SOLUCIONES.map(({ Icono, t, d, v }, i) => (
          <Reveal as="li" key={t} y={30} blur delay={(i % 3) * 0.08}>
            <span className="ss-ico"><Icono size={17} aria-hidden /></span>
            <h3>{t}</h3>
            <p>{d}</p>
            <div className="ss-solucion-vista">{v}</div>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

/* ───────── beneficios ───────── */
const BENEFICIOS = [
  { Icono: Clock, t: "Ahorra tiempo", d: "Automatiza tareas y enfócate en lo importante." },
  { Icono: Target, t: "Soluciones a medida", d: "Adaptadas a tu negocio y sector." },
  { Icono: ShieldCheck, t: "Reduce errores", d: "Procesos más precisos y confiables." },
  { Icono: ChevronsUp, t: "Aumenta la productividad", d: "Más eficiencia, mejores resultados." },
];
export function Beneficios() {
  return (
    <section id="beneficios" className="ss-seccion">
      <Titulo icono={<Star size={13} aria-hidden />} etiqueta="¿Por qué SmartSheets?" sub="Tu aliado en automatización de procesos y herramientas a medida.">
        Procesos más inteligentes <em>para un futuro más eficiente</em>
      </Titulo>
      <ul className="ss-beneficios">
        {BENEFICIOS.map(({ Icono, t, d }, i) => (
          <Reveal as="li" key={t} y={26} blur delay={i * 0.07}>
            <span className="ss-ico"><Icono size={18} aria-hidden /></span>
            <h3>{t}</h3>
            <p>{d}</p>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

/* ───────── casos habituales y reseñas ───────── */
const CASOS: Caso[] = [
  { t: "Facturación", q: "Cada mes hacemos las facturas una a una, a mano.", d: "Automatizamos la generación y el envío de facturas a partir de tus pedidos y tus datos, en tu propia herramienta o en una a medida." },
  { t: "Consolidar archivos", q: "Cada mes pegamos a mano los Excel de todas las tiendas.", d: "Lo automatizamos: los archivos se juntan, se limpian y se suman solos, sin copiar y pegar." },
  { t: "Herramientas que no encajan", q: "Ningún programa se adapta a cómo trabajamos.", d: "Creamos una herramienta o un ERP a medida con los módulos que necesitas, sin pagar por lo que no usas." },
  { t: "Datos repartidos", q: "Copiamos lo mismo en tres herramientas distintas.", d: "Conectamos tus herramientas para que el dato se escriba una sola vez y llegue donde hace falta." },
  { t: "Informes", q: "El informe de cierre nos lleva casi un día entero.", d: "Preparamos un panel que se actualiza con los datos nuevos y deja el informe listo." },
  { t: "Macros heredadas", q: "Nadie entiende la macro que hizo alguien que ya se fue.", d: "La revisamos, la documentamos y la ordenamos o la rehacemos para que cualquiera pueda mantenerla." },
];
export function Casos() {
  return (
    <section className="ss-seccion">
      <Titulo icono={<Lightbulb size={13} aria-hidden />} etiqueta="Casos habituales" sub="Algunas de las cosas que nos cuentan las empresas antes de empezar, y lo que hacemos para resolverlas.">
        Lo que nos cuentan <em>las empresas</em>
      </Titulo>
      <Reveal y={30} blur><Carrusel casos={CASOS} /></Reveal>
      <Reveal y={20} blur>
        <div className="ss-resenas">
          <div><b>Opiniones de clientes</b><p>Lee las reseñas reales de las empresas que ya confían en SmartSheets.</p></div>
          <a href={MAPA} target="_blank" rel="noopener noreferrer" className="ss-btn ss-blanco ss-peq"><MapPin size={14} aria-hidden /> Ver reseñas en Google <ArrowUpRight size={14} aria-hidden /></a>
        </div>
      </Reveal>
    </section>
  );
}

/* ───────── llamada final ───────── */
export function Cierre() {
  return (
    <section className="ss-seccion">
      <Reveal y={46} blur>
        <div className="ss-cierre">
          <div className="ss-flota a" aria-hidden><small>Informe</small><strong>Listo</strong></div>
          <div className="ss-flota b" aria-hidden><small>Horas recuperadas</small><strong>12 h</strong></div>
          <div className="ss-flota c" aria-hidden><small>Errores</small><strong>−80%</strong></div>
          <span className="ss-cierre-logo" aria-hidden><Zap size={26} /></span>
          <h2 className="ss-h2">Tus procesos, trabajando <em>para ti</em></h2>
          <p>Cuéntanos qué proceso te quita más tiempo, con las herramientas que uses hoy, y te decimos cómo automatizarlo. La primera asesoría es gratuita.</p>
          <Link href="/#contacto" className="ss-btn ss-negro">Solicita una asesoría <ArrowUpRight size={16} aria-hidden /></Link>
        </div>
      </Reveal>
    </section>
  );
}

/* ───────── texto para buscadores ───────── */
export function Texto() {
  return (
    <section className="ss-seccion">
      <Reveal y={26} blur>
        <div className="ss-texto">
          <h2>Automatización de procesos y software a medida para empresas en Madrid y España</h2>
          <div>
            <p>En SmartSheets ayudamos a empresas de todos los tamaños a ganar tiempo automatizando sus procesos: facturación, gestión de pedidos y clientes, informes y cualquier tarea repetitiva de tu día a día. Trabajamos sobre las herramientas que ya usas, como Excel, tu programa de facturación o tu correo, y las conectamos entre sí para eliminar tareas manuales, reducir errores y dar visibilidad en tiempo real sobre los datos que importan a tu negocio.</p>
            <p>Si trabajas con hojas de cálculo, desarrollamos automatizaciones en Excel a medida —macros, funciones VBA, dashboards interactivos e integraciones con otras plataformas—. Y si ninguna herramienta encaja con tu forma de trabajar, creamos un ERP o un software personalizado con los módulos que necesites. Atendemos a empresas de Madrid y de toda España, sin necesidad de cambiar de sistema cuando no hace falta.</p>
            <p>Si buscas automatizar la facturación, la gestión de tu empresa, tus flujos de trabajo o crear una herramienta a medida, en SmartSheets te ofrecemos una primera asesoría gratuita para valorar tu caso.</p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
