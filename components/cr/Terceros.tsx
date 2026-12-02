"use client";
// Google Analytics solo se carga si la persona acepta las cookies.
import { useEffect, useRef } from "react";
import { ANALYTICS_ID } from "@/lib/site";

const CLAVE = "smartsheets-cookie-choice";

export default function Terceros() {
  const cargada = useRef(false);

  useEffect(() => {
    function activar() {
      if (cargada.current) return;
      cargada.current = true;
      const w = window as unknown as { dataLayer?: unknown[]; gtag?: (...a: unknown[]) => void };
      w.dataLayer = w.dataLayer || [];
      w.gtag = function () { // eslint-disable-next-line prefer-rest-params -- gtag necesita el objeto arguments
        w.dataLayer!.push(arguments);
      };
      w.gtag("js", new Date());
      w.gtag("config", ANALYTICS_ID);
      const s = document.createElement("script");
      s.async = true; s.src = `https://www.googletagmanager.com/gtag/js?id=${ANALYTICS_ID}`;
      document.head.appendChild(s);
    }
    let guardada: string | null = null;
    try { guardada = window.localStorage.getItem(CLAVE); } catch { /* sin almacenamiento */ }
    if (guardada === "accepted") activar();
    const f = (e: Event) => { if ((e as CustomEvent).detail?.choice === "accepted") activar(); };
    window.addEventListener("smartsheets:cookie-choice", f);
    return () => window.removeEventListener("smartsheets:cookie-choice", f);
  }, []);

  return null;
}
