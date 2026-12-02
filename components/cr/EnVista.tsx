"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Monta su contenido solo cuando está cerca de la pantalla. Las figuras 3D se animan sin parar:
 * al desmontarlas fuera de vista dejan de gastar procesador. El hueco conserva su altura para que la página no salte.
 * Con `una`, una vez montado se queda (para cosas que no deben recargarse, como el calendario).
 */
export default function EnVista({ children, alto = 260, className = "", una = false }: { children: ReactNode; alto?: number; className?: string; una?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [ver, setVer] = useState(false);
  const [medido, setMedido] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting && el.offsetHeight > 0) setMedido(el.offsetHeight);
      if (e.isIntersecting || !una) setVer(e.isIntersecting);
    }, { rootMargin: "220px 0px" });
    obs.observe(el);
    return () => obs.disconnect();
  }, [una]);

  return <div ref={ref} className={className} style={ver ? undefined : { minHeight: medido || alto }}>{ver ? children : null}</div>;
}
