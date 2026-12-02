"use client";
// Formulario de consulta de siempre: envía a /api/contacto (mismo comportamiento que la web anterior, con trampa anti-spam).
import { useRef, useState } from "react";
import { Send } from "lucide-react";
import { PRIVACIDAD } from "@/lib/site";

const CAMPOS = [
  { n: "nombre", t: "Nombre", tipo: "text", auto: "name", max: 120 },
  { n: "empresa", t: "Empresa", tipo: "text", auto: "organization", max: 160 },
  { n: "email", t: "Correo", tipo: "email", auto: "email", max: 180 },
  { n: "telefono", t: "Teléfono", tipo: "tel", auto: "tel", max: 60 },
];

export default function Formulario() {
  const inicio = useRef(0);
  const [estado, setEstado] = useState<"" | "enviando" | "ok" | "error">("");

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (estado === "enviando") return;
    setEstado("enviando");
    const datos = Object.fromEntries(new FormData(form).entries());
    try {
      const r = await fetch("/api/contacto", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...datos, privacidad: !!datos.privacidad, ts: inicio.current }) });
      const d = await r.json().catch(() => ({}));
      if (!r.ok || !d.ok) throw new Error();
      form.reset();
      setEstado("ok");
    } catch {
      setEstado("error");
    }
  }

  return (
    <form className="cr-form" onSubmit={enviar} onFocus={() => { if (!inicio.current) inicio.current = Date.now(); }}>
      <div className="grid gap-3 sm:grid-cols-2">
        {CAMPOS.map((c) => (
          <label key={c.n}><span>{c.t}</span><input name={c.n} type={c.tipo} autoComplete={c.auto} maxLength={c.max} required /></label>
        ))}
      </div>
      <label><span>¿Qué proceso quieres automatizar y qué problema tiene ahora mismo?</span><textarea name="mensaje" rows={4} maxLength={4000} required /></label>
      {/* trampa para robots: las personas no la ven */}
      <input name="website" tabIndex={-1} autoComplete="off" className="cr-trampa" aria-hidden />
      <label className="cr-acepto"><input name="privacidad" type="checkbox" required /> <span>Acepto la <a href={PRIVACIDAD} target="_blank" rel="noopener noreferrer">política de privacidad</a>.</span></label>
      <button type="submit" className="cr-boton cr-oscuro justify-center" disabled={estado === "enviando"}><Send size={16} aria-hidden /> {estado === "enviando" ? "Enviando…" : "Enviar consulta"}</button>
      <p role="status" className="cr-estado-form">
        {estado === "ok" && "Hemos recibido tu consulta. Te responderemos pronto."}
        {estado === "error" && "No se ha podido enviar. Inténtalo de nuevo o escríbenos por WhatsApp."}
      </p>
    </form>
  );
}
