"use client";
// Menú superior: logotipo, cápsula con los enlaces y botón oscuro. Se queda arriba al bajar.
import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Logo from "./Logo";
import { MARCA } from "@/lib/site";

const ENLACES = [
  { t: "Soluciones", h: "/#soluciones" },
  { t: "Cómo funciona", h: "/#como-funciona" },
  { t: "Beneficios", h: "/#beneficios" },
  { t: "Agendar cita", h: "/#cita" },
  { t: "Blog", h: "/blog" },
  { t: "Contacto", h: "/#contacto" },
];

export default function Cabecera() {
  const [abierto, setAbierto] = useState(false);
  const [bajado, setBajado] = useState(false);
  useEffect(() => {
    const f = () => setBajado(window.scrollY > 16);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  return (
    <header className={`ss-nav ${bajado || abierto ? "baja" : ""}`}>
      <div className="ss-nav-in">
        <Link href="/" className="ss-marca" onClick={() => setAbierto(false)} aria-label={MARCA}>
          <Logo size={34} /><span>{MARCA}</span>
        </Link>
        <nav className="ss-capsula" aria-label={`Menú de ${MARCA}`}>{ENLACES.map((l) => <Link key={l.h} href={l.h}>{l.t}</Link>)}</nav>
        <div className="flex items-center gap-2">
          <Link href="/#contacto" className="ss-btn ss-negro ss-peq" onClick={() => setAbierto(false)}>Solicita una asesoría <ArrowUpRight size={15} aria-hidden /></Link>
          <button type="button" className="ss-burger" aria-label="Menú" aria-expanded={abierto} onClick={() => setAbierto((v) => !v)}>{abierto ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </div>
      <AnimatePresence>
        {abierto && (
          <motion.nav initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.18 }} className="ss-movil">
            {ENLACES.map((l) => <Link key={l.h} href={l.h} onClick={() => setAbierto(false)}>{l.t}</Link>)}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
