"use client";
// Formulario corto de la portada: una pregunta o consulta sin tener que reservar reunión. Envía a /api/contacto.
import { useRef, useState, type FormEvent } from "react";
import "./formulario-portada.css";

export default function FormularioPortada({ cita, privacidad }: { cita: string; privacidad: string }) {
  const inicio = useRef(0);
  const [estado, setEstado] = useState<"" | "enviando" | "ok" | "error">("");

  async function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (estado === "enviando") return;
    const datos = Object.fromEntries(new FormData(e.currentTarget).entries());
    setEstado("enviando");
    try {
      const r = await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...datos, privacidad: !!datos.privacidad, novedades: !!datos.novedades, ts: inicio.current }),
      });
      const d = await r.json().catch(() => ({}));
      if (!r.ok || !d.ok) throw new Error();
      setEstado("ok");
    } catch {
      setEstado("error");
    }
  }

  if (estado === "ok") {
    return (
      <div className="fport fport-hecho" role="status">
        <strong>¡Consulta enviada!</strong>
        <span>Te respondemos por correo lo antes posible.</span>
        <a href={cita}>¿Quieres adelantar? Reserva una llamada de 30 minutos ↓</a>
      </div>
    );
  }

  return (
    // La hora de la primera interacción sirve para descartar envíos automáticos.
    <form className="fport" onSubmit={enviar} onFocus={() => { if (!inicio.current) inicio.current = Date.now(); }}>
      <p className="fport-titulo">¿Tienes una pregunta?</p>
      <p className="fport-nota">Escríbenos y te respondemos por correo. Sin reunión.</p>
      <div className="fport-fila">
        <label><span>Nombre</span><input name="nombre" autoComplete="name" maxLength={120} required /></label>
        <label><span>Correo</span><input name="email" type="email" autoComplete="email" maxLength={180} required /></label>
      </div>
      <label><span>Tu pregunta o consulta</span><textarea name="mensaje" rows={4} maxLength={4000} required /></label>
      {/* trampa para robots: las personas no la ven */}
      <input className="fport-trampa" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <label className="fport-casilla"><input type="checkbox" name="privacidad" required /><span>Acepto la <a href={privacidad} target="_blank" rel="noopener noreferrer">política de privacidad</a></span></label>
      <label className="fport-casilla"><input type="checkbox" name="novedades" /><span>Quiero recibir novedades por correo</span></label>
      <button type="submit" disabled={estado === "enviando"}>{estado === "enviando" ? "Enviando…" : "Enviar consulta"}</button>
      {estado === "error" && <p className="fport-error" role="alert">No se ha podido enviar. Inténtalo de nuevo o escríbenos por WhatsApp.</p>}
      <a className="fport-cita" href={cita}>¿Prefieres hablar? Reserva una llamada de 30 minutos ↓</a>
    </form>
  );
}
