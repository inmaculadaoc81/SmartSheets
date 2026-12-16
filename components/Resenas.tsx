"use client";

import React, { useRef, useState } from "react";

const RESENAS: { nombre: string; empresa: string; logo: string; estrellas: number; texto: string; implementado: string; detalle: string; foto: string; imagen: string; video?: string }[] = [
  { nombre: "Kelatos", empresa: "kelatos.com", logo: "/clientes/kelatos.png", estrellas: 5, texto: "Antes pasábamos buena parte de la mañana llamando a los clientes para decirles que su equipo estaba listo, y aun así muchos tardaban semanas en venir. Ahora el cliente recibe un mensaje en cuanto terminamos la reparación y, si no pasa a recogerlo, le recordamos con cuidado cada pocos días. Los equipos no se acumulan en el taller y el trato al cliente es mejor que antes.", implementado: "Avisos y recordatorios de recogida", detalle: "Cuando el técnico termina → el cliente recibe un mensaje → si no recoge, se le recuerda solo → se anota todo en su ficha", foto: "/blog-img/reservas-automaticas-restaurante-whatsapp-3.jpg", imagen: "/blog-img/chatbot-tienda-online-preguntas-frecuentes-atencion-24-7-portada.jpg" },
  { nombre: "ThinkCentre LenovoTech", empresa: "thinkcentre.es", logo: "/clientes/thinkcentre.jpg", estrellas: 5, texto: "Nos escriben por la web con la avería del ordenador y antes teníamos que pedir los datos uno por uno. Ahora el formulario recoge el modelo y el problema, y el cliente recibe un presupuesto orientativo enseguida. Puede ver en qué punto está su equipo sin llamarnos, y nosotros ya no perdemos tiempo con preguntas repetidas.", implementado: "Presupuesto rápido y seguimiento del equipo", detalle: "El cliente rellena el formulario → recibe un presupuesto orientativo → puede consultar el estado de su reparación → aviso cuando está listo", foto: "/blog-img/chatbot-tienda-online-preguntas-frecuentes-atencion-24-7-3.jpg", imagen: "/blog-img/chatbot-tienda-online-preguntas-frecuentes-atencion-24-7-2.jpg" },
  { nombre: "DysonTech Valladolid", empresa: "valladolidserviciotecnico.es", logo: "/clientes/dysontech-valladolid.png", estrellas: 5, texto: "Las llamadas para pedir cita nos interrumpían todo el día y, a veces, se nos escapaban. Ahora el cliente elige su hueco por WhatsApp y recibe la confirmación al momento, más un recordatorio el día anterior. Casi no tenemos citas en las que no aparezcan, y el técnico llega cada mañana con la agenda ya preparada.", implementado: "Citas por WhatsApp con recordatorio", detalle: "El cliente pide cita → elige día y hora → confirmación inmediata → recordatorio el día antes → avisamos al técnico", foto: "/blog-img/reservas-automaticas-restaurante-whatsapp-2.jpg", imagen: "/blog-img/reservas-automaticas-restaurante-whatsapp-portada.jpg" },
  { nombre: "Dyson Robot Aspirador", empresa: "reparacionrobotaspirador.com", logo: "/clientes/dyson-robot-aspirador.svg", estrellas: 4, texto: "Mucha gente solo quería saber cómo iba su aspirador. Ahora lo pregunta por mensaje y recibe la respuesta al instante: si está en revisión, esperando una pieza o ya listo. Nos quitó muchísimas llamadas y los clientes están más tranquilos porque siempre saben en qué punto está su reparación.", implementado: "Respuesta automática sobre el estado de la reparación", detalle: "El cliente pregunta por su aspirador → el sistema mira su reparación → contesta con el estado → avisa cuando está arreglado", foto: "/blog-img/chatbot-tienda-online-preguntas-frecuentes-atencion-24-7-portada.jpg", imagen: "/blog-img/reservas-automaticas-restaurante-whatsapp-3.jpg" },
  { nombre: "ThermomixTech", empresa: "reparacionderobotcocina.com", logo: "/clientes/thermomixtech.png", estrellas: 5, texto: "Antes cada solicitud llegaba por un sitio distinto y había que copiarla a mano. Ahora todo entra ordenado desde la web: modelo, avería y datos de contacto. El técnico recibe un aviso con lo necesario, y al cliente le llega un mensaje para confirmar que ya tenemos su robot de cocina y cuándo lo revisaremos.", implementado: "Alta ordenada de cada reparación", detalle: "Solicitud en la web → se crea la ficha → aviso al técnico → confirmación al cliente con la fecha de revisión", foto: "/blog-img/chatbot-tienda-online-preguntas-frecuentes-atencion-24-7-2.jpg", imagen: "/blog-img/chatbot-tienda-online-preguntas-frecuentes-atencion-24-7-3.jpg" },
  { nombre: "ThermomixRepair", empresa: "reparacionrobotcocina.es", logo: "/clientes/thermomixrepair.png", estrellas: 5, texto: "El papeleo nos quitaba mucho tiempo: presupuestos, confirmaciones y avisos. Ahora, cuando el cliente acepta el presupuesto, se genera la orden de trabajo y se le avisa de que empezamos. Al terminar recibe otro mensaje para recogerlo. Todo queda registrado y hemos ganado tranquilidad en el día a día.", implementado: "Del presupuesto aceptado al aviso de recogida", detalle: "El cliente acepta el presupuesto → se crea la orden de trabajo → aviso de que empezamos → aviso cuando está listo", foto: "/blog-img/reservas-automaticas-restaurante-whatsapp-portada.jpg", imagen: "/blog-img/reservas-automaticas-restaurante-whatsapp-2.jpg" },
  { nombre: "Don Cargador", empresa: "cargadordeportatil.es", logo: "/clientes/don-cargador.jpg", estrellas: 4, texto: "Los pedidos de cargadores se gestionaban uno a uno y había confusiones con el modelo. Ahora el cliente indica su portátil y el sistema le propone el cargador compatible. Al hacer el pedido recibe su confirmación y, cuando sale el envío, un aviso con el seguimiento. Hemos reducido errores y las devoluciones.", implementado: "Cargador compatible y avisos de envío", detalle: "El cliente indica su portátil → se le propone el cargador adecuado → confirmación del pedido → aviso con el seguimiento del envío", foto: "/blog-img/reservas-automaticas-restaurante-whatsapp-3.jpg", imagen: "/blog-img/chatbot-tienda-online-preguntas-frecuentes-atencion-24-7-portada.jpg" },
  { nombre: "Top Computer", empresa: "toppcusados.com", logo: "/clientes/top-computer.png", estrellas: 5, texto: "Teníamos las consultas repartidas entre correos y mensajes y era fácil olvidarse de alguien. Ahora cada interesado queda registrado con el equipo que le gusta y recibe una respuesta rápida con la disponibilidad. Si no decide a la primera, le escribimos de nuevo pasados unos días. Vendemos más equipos usados con el mismo trabajo.", implementado: "Consultas ordenadas y seguimiento de interesados", detalle: "Consulta sobre un equipo → ficha del interesado → respuesta con la disponibilidad → recordatorio a los pocos días si no ha decidido", foto: "/blog-img/chatbot-tienda-online-preguntas-frecuentes-atencion-24-7-3.jpg", imagen: "/blog-img/chatbot-tienda-online-preguntas-frecuentes-atencion-24-7-2.jpg" },
  { nombre: "Alquiler Ordenadores Madrid", empresa: "alquilerordenadoresmadrid.es", logo: "/clientes/alquiler-ordenadores.png", estrellas: 5, texto: "Llevar los alquileres a mano era un lío: fechas de fin, renovaciones, facturas. Ahora el sistema sabe cuándo termina cada alquiler, prepara la factura y avisa al cliente para renovarlo con tiempo. Ya no se nos pasa ninguna renovación y la facturación sale puntual todos los meses.", implementado: "Facturas y renovaciones de alquiler", detalle: "Se acerca el fin del alquiler → aviso al cliente para renovar → se genera la factura → se envía por correo", foto: "/blog-img/reservas-automaticas-restaurante-whatsapp-2.jpg", imagen: "/blog-img/reservas-automaticas-restaurante-whatsapp-portada.jpg" },
  { nombre: "001web", empresa: "001web.es", logo: "/clientes/001web.png", estrellas: 5, texto: "Recibíamos peticiones de presupuesto de todo tipo y había que ordenarlas a mano. Ahora cada solicitud llega clasificada por tipo de web y presupuesto, y el cliente recibe una primera respuesta en minutos con los siguientes pasos. Nos hemos ahorrado horas a la semana y los clientes notan que contestamos mucho antes.", implementado: "Peticiones de presupuesto clasificadas", detalle: "Formulario de contacto → se clasifica por tipo de proyecto → respuesta rápida al cliente → recordatorio de seguimiento al equipo", foto: "/blog-img/chatbot-tienda-online-preguntas-frecuentes-atencion-24-7-portada.jpg", imagen: "/blog-img/reservas-automaticas-restaurante-whatsapp-3.jpg" },
];

function Estrellas({ n, tam = 15 }: { n: number; tam?: number }) {
  return (
    <span aria-label={`${n} de 5 estrellas`} style={{ display:"inline-flex", gap:2 }}>
      {[1, 2, 3, 4, 5].map((k) => (
        <svg key={k} width={tam} height={tam} viewBox="0 0 24 24" fill={k <= n ? "#f5a623" : "#e3e6ef"}><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9L12 2.5z" /></svg>
      ))}
    </span>
  );
}

function Resena_Video({ r }: { r: (typeof RESENAS)[number] }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [play, setPlay] = useState(false);
  const [error, setError] = useState(false);
  return (
    <div style={{ position:"relative", width:"100%", height:"100%", minHeight:250, borderRadius:16, overflow:"hidden", background:`#1d1250 url(${r.imagen}) center/cover no-repeat` }}>
      {!error && r.video && (
        <video ref={ref} src={r.video} poster={r.imagen} playsInline preload="none" controls={play}
          onEnded={() => setPlay(false)} onError={() => { setError(true); setPlay(false); }}
          style={{ position:"absolute", inset:0, width:"100%", height:"100%", objectFit:"cover", display: play ? "block" : "none" }} />
      )}
      {!play && (
        <>
          <div aria-hidden style={{ position:"absolute", inset:0, background:"linear-gradient(180deg,rgba(29,18,80,0.15) 0%,rgba(29,18,80,0.75) 100%)" }} />
          <button onClick={() => { if (error) return; setPlay(true); setTimeout(() => ref.current?.play().catch(() => setError(true)), 30); }}
            aria-label={`Ver el vídeo de ${r.nombre}`}
            style={{ position:"absolute", top:"50%", left:"50%", transform:"translate(-50%,-60%)", width:62, height:62, borderRadius:"50%", border:"none", cursor: error ? "default" : "pointer", background:"rgba(255,255,255,0.95)", color:"#6d4aff", display:"grid", placeItems:"center", boxShadow:"0 8px 30px rgba(0,0,0,0.35)" }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z" /></svg>
          </button>
          <div style={{ position:"absolute", left:16, right:16, bottom:14, color:"#fff", fontFamily:"inherit" }}>
            <div style={{ fontSize:"0.72rem", letterSpacing:"0.14em", textTransform:"uppercase" as const, opacity:0.8 }}>{error ? "Vídeo próximamente" : "Reseña en vídeo"}</div>
            <div style={{ fontSize:"1rem", fontWeight:500, marginTop:2 }}>{r.nombre}</div>
            <a href={`https://${r.empresa}`} target="_blank" rel="noopener noreferrer" className="rv-link" style={{ fontSize:"0.8rem", color:"#cdbfff", textDecoration:"none" }}>{r.empresa} ↗</a>
          </div>
        </>
      )}
    </div>
  );
}

export default function Resenas() {
  const POR_PAGINA = 3;
  const paginas = Math.ceil(RESENAS.length / POR_PAGINA);
  const [pg, setPg] = useState(0);
  const [dir, setDir] = useState(1);
  const [saliendo, setSaliendo] = useState(false);
  const ir = (d: number) => {
    if (saliendo) return;
    setDir(d); setSaliendo(true);
    setTimeout(() => { setPg((p) => (p + d + paginas) % paginas); setSaliendo(false); }, 280);
  };
  const grupo = RESENAS.slice(pg * POR_PAGINA, pg * POR_PAGINA + POR_PAGINA);
  // La tarjeta de imagen/vídeo de cada página: el vídeo si algún cliente del grupo lo tiene, y si no su foto.
  const conVideo = grupo.find((x) => x.video);
  const medio = conVideo ?? grupo[grupo.length - 1];
  const flecha = (activa: boolean) => ({ width:46, height:46, borderRadius:"50%", border:"1px solid rgba(255,255,255,0.55)", background: activa ? "transparent" : "transparent", color:"#fff", cursor:"pointer", display:"grid", placeItems:"center", fontSize:"1.05rem" } as const);
  const tarjeta = (x: (typeof RESENAS)[number], extra: React.CSSProperties = {}) => (
    <article key={x.nombre} className="rv-card" style={{ background:"#f6f4fb", borderRadius:16, padding:"22px 22px 20px", display:"flex", flexDirection:"column", minHeight:250, ...extra }}>
      <div aria-hidden style={{ fontFamily:"Times New Roman, Georgia, serif", fontSize:"2.6rem", lineHeight:0.6, color:"#6d4aff", height:22 }}>“</div>
      <p style={{ margin:"10px 0 0", fontSize:"0.9rem", lineHeight:1.65, color:"#2f2560", fontFamily:"inherit", display:"-webkit-box", WebkitLineClamp:5, WebkitBoxOrient:"vertical" as const, overflow:"hidden" }}>{x.texto}</p>
      <div style={{ marginTop:10, fontSize:"0.66rem", fontWeight:600, letterSpacing:"0.12em", textTransform:"uppercase" as const, color:"#6d4aff", fontFamily:"inherit" }}>{x.implementado}</div>
      <div style={{ marginTop:"auto", paddingTop:14, display:"flex", alignItems:"center", gap:11 }}>
        <img src={x.logo} alt="" style={{ width:42, height:42, borderRadius:"50%", objectFit:"contain", background:"#fff", border:"1px solid #ddd8ea", padding:4 }} />
        <div style={{ lineHeight:1.3, fontFamily:"inherit" }}>
          <div style={{ fontSize:"0.9rem", fontWeight:500, color:"#241a4d" }}>{x.nombre}</div>
          <div style={{ fontSize:"0.78rem", color:"#6a6490", display:"flex", alignItems:"center", gap:4 }}><span style={{ color:"#f59e0b" }}>★</span>{x.estrellas.toFixed(1)}/5</div>
          <a href={`https://${x.empresa}`} target="_blank" rel="noopener noreferrer" className="rv-link" style={{ fontSize:"0.76rem", color:"#6d4aff", textDecoration:"none", display:"inline-flex", alignItems:"center", gap:4, maxWidth:170, overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap" }}>{x.empresa} <span aria-hidden>↗</span></a>
        </div>
      </div>
    </article>
  );
  return (
    <section id="resenas" style={{ background:"radial-gradient(ellipse 80% 70% at 15% 0%, #5b3fd0 0%, #3a2590 45%, #1d1250 100%)", padding:"6rem 2rem", position:"relative", overflow:"hidden" }}>
      <style>{`@keyframes rvIn{from{opacity:0;transform:translateX(calc(var(--d,1)*46px)) scale(.96);filter:blur(6px)}to{opacity:1;transform:none;filter:none}}
@keyframes rvOut{from{opacity:1;transform:none;filter:none}to{opacity:0;transform:translateX(calc(var(--d,1)*-46px)) scale(.97);filter:blur(5px)}}
@keyframes rvTag{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
.rv-cards>*{animation:rvIn .6s cubic-bezier(.22,1,.36,1) both;animation-delay:calc(var(--i,0)*90ms)}
.rv-cards.rv-sale>*{animation:rvOut .28s cubic-bezier(.4,0,1,1) both;animation-delay:calc(var(--i,0)*35ms)}
.rv-card{transition:transform .35s cubic-bezier(.22,1,.36,1),box-shadow .35s}
.rv-card:hover{transform:translateY(-5px);box-shadow:0 18px 40px rgba(0,10,50,.45)}
.rv-link:hover{text-decoration:underline !important}
.rv-arrow{transition:transform .25s,background .25s,opacity .25s}.rv-arrow:hover{transform:scale(1.1);opacity:1 !important}.rv-arrow:active{transform:scale(.94)}
.rv-dot{height:6px;border-radius:6px;background:rgba(255,255,255,.3);transition:width .4s cubic-bezier(.22,1,.36,1),background .4s}
.rv-wrap{display:grid;grid-template-columns:minmax(260px,1fr) 2.1fr;gap:3rem;align-items:start}
.rv-cards{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
@media (max-width:1000px){.rv-wrap{grid-template-columns:1fr;gap:2rem}}
@media (max-width:700px){.rv-cards{grid-template-columns:1fr}.rv-cards>*{grid-column:auto !important;grid-row:auto !important}}`}</style>
      <div aria-hidden style={{ position:"absolute", inset:0, backgroundImage:"radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1.2px)", backgroundSize:"26px 26px", maskImage:"linear-gradient(180deg,transparent,#000 25%,#000 75%,transparent)", WebkitMaskImage:"linear-gradient(180deg,transparent,#000 25%,#000 75%,transparent)", pointerEvents:"none" }} />
      <div className="rv-wrap" style={{ maxWidth:1250, margin:"0 auto", position:"relative", zIndex:1 }}>
        <div>
          <h2 style={{ margin:0, fontWeight:400, fontSize:"clamp(2.2rem,4vw,3.4rem)", letterSpacing:"-0.03em", lineHeight:1.08, color:"#fff", fontFamily:"Times New Roman, Georgia, serif" }}>
            Lo que dicen<br />las empresas <em style={{ color:"#cdbfff" }}>tras automatizar.</em>
          </h2>
          <p style={{ margin:"1.4rem 0 0", maxWidth:330, fontSize:"0.92rem", lineHeight:1.75, color:"rgba(255,255,255,0.72)", fontFamily:"inherit" }}>
            Opiniones de negocios que ya trabajan con automatizaciones e IA: menos tareas repetidas, respuestas más rápidas y más tiempo para lo importante.
          </p>
          <div style={{ display:"flex", alignItems:"center", marginTop:"1.8rem" }}>
            {RESENAS.slice(0, 3).map((x, k) => (
              <img key={x.nombre} src={x.logo} alt={x.nombre} style={{ width:46, height:46, borderRadius:"50%", objectFit:"contain", background:"#fff", border:"2px solid #3a2590", padding:5, marginLeft: k ? -12 : 0 }} />
            ))}
            <span style={{ width:46, height:46, borderRadius:"50%", background:"#6d4aff", color:"#fff", display:"grid", placeItems:"center", fontSize:"0.78rem", fontWeight:600, marginLeft:-12, border:"2px solid #3a2590", fontFamily:"inherit" }}>{RESENAS.length}+</span>
          </div>
        </div>
        <div className={"rv-cards" + (saliendo ? " rv-sale" : "")} key={pg + (saliendo ? "s" : "")} style={{ ["--d" as string]: dir } as React.CSSProperties}>
          {grupo[0] && tarjeta(grupo[0], { gridColumn:2, gridRow:1, ["--i" as string]: 0 } as React.CSSProperties)}
          {grupo[1] && tarjeta(grupo[1], { gridColumn:3, gridRow:1, ["--i" as string]: 1 } as React.CSSProperties)}
          {grupo[2] && tarjeta(grupo[2], { gridColumn:1, gridRow:2, ["--i" as string]: 2 } as React.CSSProperties)}
          <div style={{ gridColumn:2, gridRow:2, minHeight:250, position:"relative", ["--i" as string]: 3 } as React.CSSProperties}>
            {medio.video
              ? <Resena_Video r={medio} />
              : (
                <div role="img" aria-label={`Imagen de lo implementado para ${medio.nombre}`} style={{ width:"100%", height:"100%", minHeight:250, borderRadius:16, background:`url(${medio.foto}) center/cover no-repeat`, position:"relative", overflow:"hidden" }}>
                  <div aria-hidden style={{ position:"absolute", inset:0, background:"linear-gradient(180deg,rgba(29,18,80,0) 35%,rgba(29,18,80,0.85) 100%)" }} />
                  <div style={{ position:"absolute", left:16, right:16, bottom:14, color:"#fff", fontFamily:"inherit" }}>
                    <div style={{ fontSize:"0.72rem", letterSpacing:"0.14em", textTransform:"uppercase" as const, opacity:0.8 }}>Caso real</div>
                    <div style={{ fontSize:"1rem", fontWeight:500, marginTop:2 }}>{medio.nombre}</div>
                    <a href={`https://${medio.empresa}`} target="_blank" rel="noopener noreferrer" className="rv-link" style={{ fontSize:"0.8rem", color:"#cdbfff", textDecoration:"none" }}>{medio.empresa} ↗</a>
                  </div>
                </div>
              )}
          </div>
          <div style={{ gridColumn:3, gridRow:2, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:18, ["--i" as string]: 4 } as React.CSSProperties}>
            <div style={{ display:"flex", gap:14 }}>
              <button className="rv-arrow" onClick={() => ir(-1)} aria-label="Reseñas anteriores" style={{ ...flecha(false), opacity:0.8 }}>←</button>
              <button className="rv-arrow" onClick={() => ir(1)} aria-label="Reseñas siguientes" style={{ ...flecha(true), background:"#fff", color:"#3a2590", border:"none" }}>→</button>
            </div>
            <div aria-hidden style={{ display:"flex", gap:6, alignItems:"center" }}>
              {Array.from({ length: paginas }).map((_, k) => <span key={k} className="rv-dot" style={{ width: k === pg ? 24 : 6, background: k === pg ? "#fff" : undefined }} />)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
