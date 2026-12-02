"use client";
// Casos habituales en abanico: la tarjeta del centro se lee entera y las de los lados se inclinan y se desenfocan. Flechas, puntos y teclado.
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface Caso { t: string; q: string; d: string }

export default function Carrusel({ casos }: { casos: Caso[] }) {
  const [i, setI] = useState(0);
  const n = casos.length;
  const ir = (k: number) => setI(((k % n) + n) % n);
  return (
    <div className="ss-abanico" role="region" aria-roledescription="carrusel" aria-label="Casos habituales" tabIndex={0}
      onKeyDown={(e) => { if (e.key === "ArrowRight") ir(i + 1); if (e.key === "ArrowLeft") ir(i - 1); }}>
      <div className="ss-abanico-pista">
        {casos.map((c, k) => {
          let off = k - i;
          if (off > n / 2) off -= n;
          if (off < -n / 2) off += n;
          const lejos = Math.abs(off) > 2;
          return (
            <article key={c.t} className={`ss-caso ${off === 0 ? "centro" : ""}`} aria-hidden={off !== 0}
              style={{ transform: `translateX(${off * 62}%) translateY(${Math.abs(off) * 14}px) rotate(${off * 5}deg) scale(${off === 0 ? 1 : 0.88})`, opacity: lejos ? 0 : off === 0 ? 1 : 0.55, zIndex: 10 - Math.abs(off), filter: off === 0 ? "none" : "blur(1.2px)", pointerEvents: off === 0 ? "auto" : "none" }}
              onClick={() => off !== 0 && ir(k)}>
              <span className="ss-caso-etiqueta">{c.t}</span>
              <p className="ss-caso-q">«{c.q}»</p>
              <p className="ss-caso-d">{c.d}</p>
            </article>
          );
        })}
      </div>
      <div className="ss-abanico-ctl">
        <button type="button" aria-label="Anterior" onClick={() => ir(i - 1)}><ChevronLeft size={18} /></button>
        <div className="ss-puntos">{casos.map((c, k) => <button key={c.t} type="button" aria-label={`Caso ${k + 1}`} className={k === i ? "on" : ""} onClick={() => ir(k)} />)}</div>
        <button type="button" aria-label="Siguiente" onClick={() => ir(i + 1)}><ChevronRight size={18} /></button>
      </div>
    </div>
  );
}
