"use client";
// Portátil de la portada, con una hoja de Excel de ejemplo que funciona: se editan las celdas y se recalculan los totales,
// el panel se actualiza solo y una «macro» hace paso a paso lo que hoy se hace a mano. Todos los datos son inventados.
import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUp, Check, Play, RotateCcw } from "lucide-react";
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

function Donut({ pct }: { pct: number }) {
  const r = 46, c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 120 120" className="ss-donut" role="img" aria-label={`${Math.round(pct * 100)} % del objetivo`}>
      <circle cx="60" cy="60" r={r} fill="none" stroke="#ece6ff" strokeWidth="13" />
      <circle cx="60" cy="60" r={r} fill="none" stroke="url(#ssDonut)" strokeWidth="13" strokeLinecap="round" strokeDasharray={`${c * Math.min(pct, 1)} ${c}`} transform="rotate(-90 60 60)" style={{ transition: "stroke-dasharray .6s cubic-bezier(.3,.7,.3,1)" }} />
      <defs><linearGradient id="ssDonut" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#9a6bff" /><stop offset="1" stopColor="#5b2de0" /></linearGradient></defs>
      <text x="60" y="57" textAnchor="middle" className="n">{Math.round(pct * 100)}%</text>
      <text x="60" y="73" textAnchor="middle" className="s">del objetivo</text>
    </svg>
  );
}

export default function Laptop() {
  const [vista, setVista] = useState<Vista>("hoja");
  const [datos, setDatos] = useState(INICIAL);
  const [fila, setFila] = useState(0);
  const [paso, setPaso] = useState(0);
  const [corriendo, setCorriendo] = useState(false);
  const temporizadores = useRef<ReturnType<typeof setTimeout>[]>([]);
  const hojaRef = useRef<HTMLDivElement>(null);
  const pausaHasta = useRef(0);
  const datosRef = useRef(INICIAL);
  const [bot, setBot] = useState<{ x: number; y: number; texto: string } | null>(null);
  const [editando, setEditando] = useState<string | null>(null);
  const [delta, setDelta] = useState<{ x: number; y: number; n: number; id: number } | null>(null);

  const totales = datos.map((f) => f.reduce((a, b) => a + b, 0));
  const total = totales.reduce((a, b) => a + b, 0);
  const maxTotal = Math.max(...totales, 1);
  const mejor = totales.indexOf(Math.max(...totales));
  const feb = datos.reduce((a, f) => a + f[1], 0), mar = datos.reduce((a, f) => a + f[2], 0);
  const variacion = feb ? Math.round(((mar - feb) / feb) * 100) : 0;
  const pctObj = Math.round((total / OBJETIVO) * 100);

  useEffect(() => () => { temporizadores.current.forEach(clearTimeout); }, []);
  useEffect(() => { datosRef.current = datos; }, [datos]);

  // Un «bot» recorre la hoja como un compañero conectado: mueve su cursor a una celda, la edita y los totales se recalculan.
  // Se detiene unos segundos cuando la persona toca la hoja, y no se mueve si el sistema pide reducir el movimiento.
  useEffect(() => {
    if (vista !== "hoja") { setBot(null); setEditando(null); return; }
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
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

  function cambiar(f: number, c: number, valor: string) {
    pausaHasta.current = Date.now() + 9000;
    setBot(null); setEditando(null);
    const n = Math.max(0, Math.min(99999, Number(valor.replace(/\D/g, "")) || 0));
    setDatos((d) => d.map((fila, i) => (i === f ? fila.map((x, j) => (j === c ? n : x)) : fila)));
  }

  function ejecutar() {
    if (corriendo) return;
    temporizadores.current.forEach(clearTimeout);
    temporizadores.current = [];
    setPaso(0); setCorriendo(true);
    PASOS.forEach((_, i) => { temporizadores.current.push(setTimeout(() => { setPaso(i + 1); if (i === PASOS.length - 1) setCorriendo(false); }, 750 * (i + 1))); });
  }
  function reiniciar() {
    temporizadores.current.forEach(clearTimeout);
    temporizadores.current = [];
    setPaso(0); setCorriendo(false);
  }

  return (
    <div className="ss-laptop">
      <div className="ss-pantalla">
        <div className="ss-app-top">
          <span className="ss-app-logo"><Logo size={22} /></span>
          <div className="ss-tabs" role="tablist" aria-label="Pantallas del ejemplo">
            {VISTAS.map(([v, t]) => <button key={v} type="button" role="tab" aria-selected={vista === v} className={vista === v ? "on" : ""} onClick={() => setVista(v)}>{t}</button>)}
          </div>
          <span className="ss-ejemplo">{vista === "hoja" ? <><i className="ss-bot-punto" />Bot activo · </> : null}Datos de ejemplo</span>
        </div>

        {vista === "hoja" && (
          <div className="ss-vista">
            <h3>Buenos días, equipo</h3>
            <p>Un bot va actualizando la hoja por ti. Toca cualquier número y los totales se recalculan solos.</p>
            <div className="ss-kpis">
              <div className="ss-kpi"><small>Ventas del trimestre</small><strong>{eur(total)} €</strong><em className={variacion >= 0 ? "sube" : "baja"}>{variacion >= 0 ? <ArrowUp size={11} /> : <ArrowDown size={11} />}{Math.abs(variacion)} % en marzo</em></div>
              <div className="ss-kpi"><small>Mejor tienda</small><strong>{TIENDAS[mejor]}</strong><em>{eur(totales[mejor])} €</em></div>
              <div className="ss-kpi"><small>Objetivo del trimestre</small><strong>{pctObj} %</strong><i className="ss-prog"><b style={{ width: `${Math.min(100, pctObj)}%` }} /></i></div>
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
                <div className="ss-bars mini">
                  {totales.map((t, i) => (
                    <div key={TIENDAS[i]}><span style={{ height: `${Math.max(8, (t / maxTotal) * 100)}%` }} className={t === maxTotal ? "top" : ""} /><em>{TIENDAS[i].slice(0, 3)}</em><b>{eur(t)}</b></div>
                  ))}
                </div>
                <p className="ss-lado-pie"><i className="ss-bot-punto" />Se actualiza con la hoja</p>
              </aside>
            </div>
          </div>
        )}

        {vista === "panel" && (
          <div className="ss-vista">
            <h3>Panel de ventas</h3>
            <p>Se alimenta de la hoja: edita un número y mira cómo cambia.</p>
            <div className="ss-panel-g">
              <div className="ss-c"><Donut pct={total / OBJETIVO} /><small>{eur(total)} de {eur(OBJETIVO)} (objetivo del trimestre)</small></div>
              <div className="ss-c">
                <small className="ss-ct">Ventas por tienda</small>
                <div className="ss-bars">
                  {totales.map((t, i) => (
                    <div key={TIENDAS[i]}><span style={{ height: `${Math.max(8, (t / maxTotal) * 100)}%` }} className={t === maxTotal ? "top" : ""} /><em>{TIENDAS[i].slice(0, 3)}</em><b>{eur(t)}</b></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {vista === "auto" && (
          <div className="ss-vista">
            <h3>Automatización «Cierre semanal»</h3>
            <p>Lo que antes se hacía a mano, facturas incluidas, en un solo clic.</p>
            <ul className="ss-pasos-l">
              {PASOS.map((p, i) => (
                <li key={p} className={paso > i ? "hecho" : paso === i && corriendo ? "ahora" : ""}>
                  <span>{paso > i ? <Check size={13} /> : i + 1}</span>{p}
                </li>
              ))}
            </ul>
            <div className="ss-auto-pie">
              {paso < PASOS.length
                ? <button type="button" className="ss-pb" onClick={ejecutar} disabled={corriendo}><Play size={13} /> {corriendo ? "Ejecutando…" : "Ejecutar macro"}</button>
                : <><b className="ss-ok">Facturas e informe enviados</b><button type="button" className="ss-pb gris" onClick={reiniciar}><RotateCcw size={13} /> Repetir</button></>}
            </div>
          </div>
        )}
      </div>
      <div className="ss-base" aria-hidden />
    </div>
  );
}
