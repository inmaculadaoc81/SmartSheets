import { MessageCircle } from "lucide-react";
import { WA } from "@/lib/site";

export default function WhatsApp() {
  return <a href={WA} target="_blank" rel="noopener noreferrer" className="cr-whatsapp" aria-label="Hablar por WhatsApp"><MessageCircle size={25} /></a>;
}
