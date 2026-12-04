import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import "./globals.css";
import "./ss.css";
import AvisoCookies from "@/components/AvisoCookies";
import Movimiento from "@/components/anim/Movimiento";
import Cabecera from "@/components/ss/Cabecera";
import Pie from "@/components/ss/Pie";
import WhatsApp from "@/components/cr/WhatsApp";
import Terceros from "@/components/cr/Terceros";
import { MARCA, SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from "@/lib/site";

const texto = Figtree({ variable: "--font-texto", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  openGraph: { title: SITE_TITLE, description: SITE_DESCRIPTION, url: SITE_URL, siteName: MARCA, locale: "es_ES", type: "website", images: [{ url: "/og-compartir.png", width: 1200, height: 630, alt: "SmartSheets: automatización de procesos, Excel y ERP" }] },
  twitter: { card: "summary_large_image", images: ["/og-compartir.png"] },
  alternates: { canonical: "./" },
  robots: { index: true, follow: true },
};

const FICHA = {
  "@context": "https://schema.org", "@type": "ProfessionalService", name: "SmartSheets", alternateName: "SmartSheets | Automatización de procesos y Excel", url: `${SITE_URL}/`,
  telephone: "+34 623 201 011", description: "Automatización de procesos de facturación, gestión y flujos de trabajo, en Excel o en otras herramientas, y desarrollo de ERP y software a medida para empresas.",
  address: { "@type": "PostalAddress", streetAddress: "Calle Blasco de Garay 63, Local 2", addressLocality: "Madrid", postalCode: "28015", addressRegion: "Madrid", addressCountry: "ES" },
  areaServed: "España", geo: { "@type": "GeoCoordinates", latitude: 40.4329, longitude: -3.7083 }, hasMap: "https://maps.google.com/?q=Calle+Blasco+de+Garay+63+Chamberí+Madrid",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={texto.variable}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(FICHA) }} />
        <Movimiento>
          <Cabecera />
          {children}
          <Pie />
          <WhatsApp />
          <Terceros />
          <AvisoCookies />
        </Movimiento>
      </body>
    </html>
  );
}
