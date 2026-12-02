import { permanentRedirect } from "next/navigation";

// Direcciones antiguas que ya no existen: llevan a la portada, como en la web anterior.
export default function Resto() {
  permanentRedirect("/");
}
