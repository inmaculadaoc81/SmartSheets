"use client";
// Portátil de la portada: un ERP de ejemplo que trabaja solo. Un bot actualiza la hoja, el panel se mueve con cada pedido
// (y emite facturas) y la automatización se repite sin que nadie la toque. La persona puede editar la hoja y el bot se calla unos segundos.
// Las tres pantallas están siempre montadas una sobre otra, así el tamaño no cambia al pulsar una pestaña. Todos los datos son inventados.
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion } from "framer-motion";
import { ArrowDown, ArrowUp, Check, FileText, RotateCcw, Send, ShoppingCart } from "lucide-react";
import Logo from "./Logo";

type Vista = "hoja" | "panel" | "auto";
const VISTAS: [Vista, string][] = [["hoja", "Hoja de ventas"], ["panel", "Panel"], ["auto", "Automatización"]];
const TIENDAS = ["Madrid", "Barcelona", "Valencia", "Sevilla"];
const MESES = ["Ene", "Feb", "Mar"];
const INICIAL = [[120, 150, 180], [90, 110, 95], [70, 85, 100], [60, 55, 75]];
const OBJETIVO = 1500;
const PASOS = ["Leer los pedidos de cada tienda", "Generar las facturas", "Calcular totales y comparar con el objetivo", "Enviar facturas e informe por correo"];
const COLUMNAS = ["A", "B", "C", "D", "E"];
const eur = (n: number) => n.toLocaleString("es-ES");
const hora = () => new Date().toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
const sinMovimiento = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Número que sube o baja de forma suave hasta su valor nuevo. */
function Numero({ valor, sufijo = "" }: { valor: number; sufijo?: string }) {
  const [mostrado, setMostrado] = useState(valor);
  const desde = useRef(valor);
  useEffect(() => {
    const a = animate(desde.current, valor, { duration: 0.7, ease: [0.2, 0.7, 0.25, 1], onUpdate: (v) => { desde.current = v; setMostrado(Math.round(v)); } });
    return () => a.stop();
  }, [valor]);
  return <>{eur(mostrado)}{sufijo}</>;
}

function Donut({ pct }: { pct: number }) {
  const r = 46, c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 120 120" className="ss-donut" role="img" aria-label={`${Math.round(pct * 100)} % del objetivo`}>
      <circle cx="60" cy="60" r={r} fill="none" stroke="#ece6ff" strokeWidth="13" />
      <motion.circle cx="60" cy="60" r={r} fill="none" stroke="url(#ssDonut)" strokeWidth="13" strokeLinecap="round" transform="rotate(-90 60 60)"
        initial={false} animate={{ strokeDasharray: `${c * Math.min(pct, 1)} ${c}` }} transition={{ type: "spring", stiffness: 70, damping: 16 }} />
      <defs><linearGradient id="ssDonut" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#9a6bff" /><stop offset="1" stopColor="#5b2de0" /></linearGradient></defs>
      <text x="60" y="57" textAnchor="middle" className="n">{Math.round(pct * 100)}%</text>
      <text x="60" y="73" textAnchor="middle" className="s">del objetivo</text>
    </svg>
  );
}

function Barras({ totales, mini = false }: { totales: number[]; mini?: boolean }) {
  const max = Math.max(...totales, 1);
  return (
    <div className={`ss-bars ${mini ? "mini" : ""}`}>
      {totales.map((t, i) => (
        <div key={TIENDAS[i]}>
          <motion.span initial={false} animate={{ height: `${Math.max(8, (t / max) * 100)}%` }} transition={{ type: "spring", stiffness: 110, damping: 15 }} className={t === max ? "top" : ""} />
          <em>{TIENDAS[i].slice(0, 3)}</em><b><Numero valor={t} /></b>
        </div>
      ))}
    </div>
  );
}

interface Evento { id: number; t: string; s: string; h: string; Icono: typeof ShoppingCart }

export default function Laptop() {
  const [vista, setVista] = useState<Vista>("hoja");
  const [datos, setDatos] = useState(INICIAL);
  const [fila, setFila] = useState(0);
  const [paso, setPaso] = useState(0);
  const [vuelta, setVuelta] = useState(0);
  const [eventos, setEventos] = useState<Evento[]>([]);
  const hojaRef = useRef<HTMLDivElement>(null);
  const pausaHasta = useRef(0);
  const datosRef = useRef(INICIAL);
  const factura = useRef(1040);
  const idEv = useRef(0);
  const [bot, setBot] = useState<{ x: number; y: number; texto: string } | null>(null);
  const [editando, setEditando] = useState<string | null>(null);
  const [delta, setDelta] = useState<{ x: number; y: number; n: number; id: number } | null>(null);

  const totales = datos.map((f) => f.reduce((a, b) => a + b, 0));
  const total = totales.reduce((a, b) => a + b, 0);
  const mejor = totales.indexOf(Math.max(...totales));
  const feb = datos.reduce((a, f) => a + f[1], 0), mar = datos.reduce((a, f) => a + f[2], 0);
  const variacion = feb ? Math.round(((mar - feb) / feb) * 100) : 0;
  const pctObj = Math.round((total / OBJETIVO) * 100);

  useEffect(() => { datosRef.current = datos; }, [datos]);

  // 1) Hoja: un «bot» recorre las celdas como un compañero conectado, las edita y los totales se recalculan.
  useEffect(() => {
    if (vista !== "hoja") { setBot(null); setEditando(null); setDelta(null); return; }
    if (sinMovimiento()) return;
    let vivo = true;
    const esperas: ReturnType<typeof setTimeout>[] = [];
    const t = (fn: () => void, ms: number) => { esperas.push(setTimeout(() => { if (vivo) fn(); }, ms)); };
    let contador = 0;
    const ciclo = () => {
      const hoja = hojaRef.current;
      if (!hoja || Date.now() < pausaHasta.current) { t(ciclo, 1500); return; }
      const i = Math.floor(Math.random() * TIENDAS.length), j = Math.floor(Math.random() * MESES.length);
      const celda = hoja.querySelector<HTMLElement>(`[data-celda="${i}-${j}"]`);
      if (!celda) { t(ciclo, 1500); return; }
      const h = hoja.getBoundingClientRect(), c = celda.getBoundingClientRect();
      const x = c.left - h.left + hoja.scrollLeft + c.width * 0.62, y = c.top - h.top + hoja.scrollTop + c.height * 0.55;
      setBot({ x, y, texto: `Bot · ${["B", "C", "D"][j]}${i + 2}` });
      t(() => setEditando(`${i}-${j}`), 850);
      t(() => {
        const actual = datosRef.current[i][j];
        const cambio = (Math.random() < 0.55 ? 1 : -1) * (6 + Math.floor(Math.random() * 28));
        const nuevo = Math.max(10, actual + cambio);
        setDatos((d) => d.map((f, a) => (a === i ? f.map((v, b) => (b === j ? nuevo : v)) : f)));
        setDelta({ x, y, n: nuevo - actual, id: ++contador });
      }, 1500);
      t(() => setEditando(null), 2200);
      t(() => setDelta(null), 3100);
      t(ciclo, 3700);
    };
    t(ciclo, 1800);
    return () => { vivo = false; esperas.forEach(clearTimeout); setBot(null); setEditando(null); setDelta(null); };
  }, [vista]);

  // 2) Panel: entran pedidos nuevos solos, se emiten y envían las facturas, y todo el panel se mueve.
  useEffect(() => {
    if (vista !== "panel" || sinMovimiento()) return;
    const nuevoPedido = () => {
      const i = Math.floor(Math.random() * TIENDAS.length);
      const importe = 8 + Math.floor(Math.random() * 30);
      setDatos((d) => d.map((f, a) => (a === i ? f.map((v, b) => (b === 2 ? v + importe : v)) : f)));
      const n = ++factura.current;
      setEventos((l) => [
        { id: ++idEv.current, t: `Factura FA-${n} emitida y enviada`, s: `Pedido nuevo en ${TIENDAS[i]} · ${importe} €`, h: hora(), Icono: Send },
        ...l,
      ].slice(0, 4));
    };
    nuevoPedido();
    const iv = setInterval(nuevoPedido, 2300);
    return () => clearInterval(iv);
  }, [vista]);

  // 3) Automatización: se ejecuta en bucle sin que nadie la toque.
  useEffect(() => {
    if (vista !== "auto") { setPaso(0); return; }
    if (sinMovimiento()) { setPaso(PASOS.length); return; }
    let vivo = true;
    const esperas: ReturnType<typeof setTimeout>[] = [];
    const t = (fn: () => void, ms: number) => { esperas.push(setTimeout(() => { if (vivo) fn(); }, ms)); };
    const correr = () => {
      setPaso(0);
      PASOS.forEach((_, i) => t(() => setPaso(i + 1), 1000 * (i + 1)));
      t(correr, 1000 * PASOS.length + 3600);
    };
    t(correr, 350);
    return () => { vivo = false; esperas.forEach(clearTimeout); };
  }, [vista, vuelta]);

  function cambiar(f: number, c: number, valor: string) {
    pausaHasta.current = Date.now() + 9000;
    setBot(null); setEditando(null);
    const n = Math.max(0, Math.min(99999, Number(valor.replace(/\D/g, "")) || 0));
    setDatos((d) => d.map((fila, i) => (i === f ? fila.map((x, j) => (j === c ? n : x)) : fila)));
  }

  const resultados = ["14 pedidos leídos", "14 facturas generadas", `${eur(total)} € · ${pctObj} % del objetivo`, "14 facturas e informe enviados"];
  const etiqueta = vista === "hoja" ? "Bot actualizando la hoja" : vista === "panel" ? "Se actualiza solo" : "Funcionando solo";
  const pantalla = (v: Vista) => ({
    animate: { opacity: vista === v ? 1 : 0, y: vista === v ? 0 : 14, filter: vista === v ? "blur(0px)" : "blur(6px)", scale: vista === v ? 1 : 0.985 },
    transition: { duration: 0.35, ease: [0.2, 0.7, 0.25, 1] as [number, number, number, number] },
    initial: false as const, inert: vista !== v, "aria-hidden": vista !== v,
  });

  return (
    <div className="ss-laptop">
      <div className="ss-pantalla">
        <div className="ss-app-top">
          <span className="ss-app-logo"><Logo size={22} /></span>
          <div className="ss-tabs" role="tablist" aria-label="Pantallas del ejemplo">
            {VISTAS.map(([v, t]) => (
              <button key={v} type="button" role="tab" aria-selected={vista === v} className={vista === v ? "on" : ""} onClick={() => setVista(v)}>
                {vista === v && <motion.i layoutId="ss-tab-activa" className="ss-tab-fondo" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                <span>{t}</span>
              </button>
            ))}
          </div>
          <span className="ss-ejemplo"><i className="ss-bot-punto" /><AnimatePresence mode="wait" initial={false}><motion.span key={etiqueta} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} transition={{ duration: 0.18 }}>{etiqueta} · datos de ejemplo</motion.span></AnimatePresence></span>
        </div>

        <div className="ss-vistas">
          {/* ───────── hoja ───────── */}
          <motion.div className="ss-vista" {...pantalla("hoja")}>
            <h3>Buenos días, equipo</h3>
            <p>Un bot va actualizando la hoja por ti. Toca cualquier número y los totales se recalculan solos.</p>
            <div className="ss-kpis">
              <div className="ss-kpi"><small>Ventas del trimestre</small><strong><Numero valor={total} sufijo=" €" /></strong><em className={variacion >= 0 ? "sube" : "baja"}>{variacion >= 0 ? <ArrowUp size={11} /> : <ArrowDown size={11} />}{Math.abs(variacion)} % en marzo</em></div>
              <div className="ss-kpi"><small>Mejor tienda</small><strong>{TIENDAS[mejor]}</strong><em>{eur(totales[mejor])} €</em></div>
              <div className="ss-kpi"><small>Objetivo del trimestre</small><strong><Numero valor={pctObj} sufijo=" %" /></strong><i className="ss-prog"><motion.b initial={false} animate={{ width: `${Math.min(100, pctObj)}%` }} transition={{ type: "spring", stiffness: 90, damping: 18 }} /></i></div>
            </div>
            <div className="ss-hoja-g">
              <div className="ss-hoja-col">
                <div className="ss-formula"><b>fx</b><span>{`=SUMA(B${fila + 2}:D${fila + 2})`}</span><i>{eur(totales[fila])}</i></div>
                <div className="ss-hoja" role="table" aria-label="Ventas por tienda y mes" ref={hojaRef}>
                  <div className="cab" role="row"><span /> {COLUMNAS.map((c) => <span key={c}>{c}</span>)}</div>
                  <div className="enc" role="row"><span>1</span><span>Tienda</span>{MESES.map((m) => <span key={m}>{m}</span>)}<span>Total</span></div>
                  {datos.map((f, i) => (
                    <div key={TIENDAS[i]} className={`fila ${fila === i ? "sel" : ""}`} role="row">
                      <span>{i + 2}</span><span className="t">{TIENDAS[i]}</span>
                      {f.map((v, j) => (
                        <input key={j} data-celda={`${i}-${j}`} className={editando === `${i}-${j}` ? "bot-edita" : ""} inputMode="numeric" aria-label={`${TIENDAS[i]} ${MESES[j]}`} value={v} onFocus={() => { setFila(i); pausaHasta.current = Date.now() + 9000; }} onChange={(e) => cambiar(i, j, e.target.value)} />
                      ))}
                      <span className="tot">{eur(totales[i])}</span>
                    </div>
                  ))}
                  <div className="fila suma" role="row"><span>6</span><span className="t">Total</span><span /><span /><span /><span className="tot">{eur(total)}</span></div>
                  {bot && (
                    <div className="ss-cursor" style={{ transform: `translate(${bot.x}px, ${bot.y}px)` }} aria-hidden>
                      <svg width="22" height="22" viewBox="0 0 22 22"><path d="M3 2l15 7.5-6.2 1.8L9.6 18z" fill="#7b4dff" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" /></svg>
                      <span>{bot.texto}</span>
                    </div>
                  )}
                  {delta && (
                    <div key={delta.id} className={`ss-delta ${delta.n >= 0 ? "sube" : "baja"}`} style={{ left: delta.x, top: delta.y }} aria-hidden>
                      {delta.n >= 0 ? <ArrowUp size={11} /> : <ArrowDown size={11} />}{delta.n >= 0 ? "+" : "−"}{Math.abs(delta.n)}
                    </div>
                  )}
                </div>
              </div>
              <aside className="ss-lado" aria-label="Resumen por tienda">
                <small className="ss-ct">Ventas por tienda</small>
                <Barras totales={totales} mini />
                <p className="ss-lado-pie"><i className="ss-bot-punto" />Se actualiza con la hoja</p>
              </aside>
            </div>
          </motion.div>

          {/* ───────── panel ───────── */}
          <motion.div className="ss-vista" {...pantalla("panel")}>
            <h3>Panel de ventas</h3>
            <p>Entran pedidos, se emiten y se envían las facturas, y el panel se mueve solo. Nadie toca nada.</p>
            <div className="ss-panel-g">
              <div className="ss-c"><Donut pct={total / OBJETIVO} /><small><Numero valor={total} /> de {eur(OBJETIVO)} (objetivo del trimestre)</small></div>
              <div className="ss-c">
                <small className="ss-ct">Ventas por tienda</small>
                <Barras totales={totales} />
              </div>
              <div className="ss-c ss-feed">
                <small className="ss-ct">Actividad automática</small>
                <ul>
                  <AnimatePresence initial={false}>
                    {eventos.map(({ id, t, s, h, Icono }) => (
                      <motion.li key={id} layout initial={{ opacity: 0, x: 24, scale: 0.96 }} animate={{ opacity: 1, x: 0, scale: 1 }} exit={{ opacity: 0, x: -12 }} transition={{ type: "spring", stiffness: 260, damping: 24 }}>
                        <span><Icono size={13} /></span>
                        <p><b>{t}</b><small>{s}</small></p>
                        <em>{h}</em>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                  {eventos.length === 0 && <li className="vacio"><span><ShoppingCart size={13} /></span><p><b>Esperando pedidos…</b></p></li>}
                </ul>
              </div>
            </div>
          </motion.div>

          {/* ───────── automatización ───────── */}
          <motion.div className="ss-vista" {...pantalla("auto")}>
            <h3>Automatización «Cierre semanal»</h3>
            <p>Se ejecuta sola, una y otra vez: lo que antes se hacía a mano, facturas incluidas.</p>
            <i className="ss-prog grande"><motion.b initial={false} animate={{ width: `${(paso / PASOS.length) * 100}%` }} transition={{ duration: 0.5, ease: "easeOut" }} /></i>
            <ul className="ss-pasos-l">
              {PASOS.map((p, i) => {
                const hecho = paso > i, ahora = paso === i;
                return (
                  <motion.li key={p} className={hecho ? "hecho" : ahora ? "ahora" : ""} animate={{ x: hecho || ahora ? 0 : 6, opacity: hecho || ahora ? 1 : 0.55 }} transition={{ duration: 0.3 }}>
                    <span>{hecho ? <Check size={13} /> : i + 1}</span>
                    <p>{p}</p>
                    <motion.em initial={false} animate={{ opacity: hecho ? 1 : 0, y: hecho ? 0 : 6 }} transition={{ duration: 0.25 }}><FileText size={11} /> {resultados[i]}</motion.em>
                  </motion.li>
                );
              })}
            </ul>
            <div className="ss-auto-pie">
              <AnimatePresence mode="wait" initial={false}>
                {paso >= PASOS.length
                  ? <motion.b key="ok" className="ss-ok" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}><Check size={14} /> Facturas e informe enviados</motion.b>
                  : <motion.b key="run" className="ss-ok trabajando" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><i className="ss-bot-punto" />Trabajando…</motion.b>}
              </AnimatePresence>
              <button type="button" className="ss-pb gris" onClick={() => setVuelta((v) => v + 1)}><RotateCcw size={13} /> Volver a ejecutar</button>
            </div>
          </motion.div>
        </div>
      </div>
      <div className="ss-base" aria-hidden />
    </div>
  );
}
