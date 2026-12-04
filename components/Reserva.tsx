"use client";

import { useEffect } from "react";
import Cal, { getCalApi } from "@calcom/embed-react";
import { CAL } from "@/lib/site";

/** Calendario de Cal.com. `oscuro` lo muestra sin fondo blanco, para ponerlo sobre el marco de cristal de la portada. */
export default function Reserva({ oscuro = false }: { oscuro?: boolean }) {
  useEffect(() => {
    if (!oscuro) return;
    (async () => {
      const cal = await getCalApi();
      cal("ui", { theme: "dark", hideEventTypeDetails: true, cssVarsPerTheme: { dark: { "cal-brand": "#9a6bff", "cal-bg": "rgba(0,0,0,0)", "cal-bg-muted": "rgba(255,255,255,0.09)", "cal-bg-subtle": "rgba(255,255,255,0.06)", "cal-bg-emphasis": "rgba(255,255,255,0.12)" }, light: { "cal-brand": "#9a6bff" } } });
    })();
  }, [oscuro]);
  return (
    <Cal
      calLink={CAL}
      style={{ width: "100%", minHeight: oscuro ? 470 : 420 }}
      config={{ layout: "month_view", theme: oscuro ? "dark" : "light", ...(oscuro ? { hideEventTypeDetails: "true" } : {}) }}
    />
  );
}
