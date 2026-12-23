import type { Metadata } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import "../globals.css";
import { Header } from "@/components/layout/Header/Header";
import { Footer } from "@/components/layout/Footer/Footer";
import { WhatsAppFab } from "@/components/common/WhatsAppFab";
import { Medidor } from "@/components/analitica/Medidor";
import { ScrollToTop } from "@/components/common/ScrollToTop";
import { MotionProvider } from "@/components/common/MotionProvider";
import { empresa } from "@/content/empresa";
import { getNavegacionDinamica } from "@/lib/cms/navegacion";
import { JsonLd } from "@/components/seo/JsonLd";
import { schemaOrganizacion, schemaSitio } from "@/lib/seo/schemas";
import { SITE_URL } from "@/lib/site";

const plexSans = IBM_Plex_Sans({
  variable: "--font-plex",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const revalidate = 3600;

const DESCRIPCION_SITIO =
  "Representantes de EMERSON Automation Solutions en Bahía Blanca y la zona. Soluciones de automatización, instrumentación y control de procesos para la industria.";

export const metadata: Metadata = {
  // Base para resolver las URLs relativas de Open Graph y de las canónicas.
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${empresa.nombre} — Automatización e instrumentación industrial`,
    template: `%s · ${empresa.nombreCorto}`,
  },
  description: DESCRIPCION_SITIO,
  applicationName: empresa.nombre,
  authors: [{ name: empresa.nombre, url: SITE_URL }],
  creator: empresa.nombre,
  publisher: empresa.nombre,
  // Palabras clave del rubro. Google ya no las usa para rankear, pero siguen
  // sirviendo como señal de contexto para otros buscadores y modelos de IA.
  keywords: [
    "automatización industrial",
    "instrumentación industrial",
    "válvulas de control",
    "control de procesos",
    "EMERSON Automation Solutions",
    "Fisher",
    "Rosemount",
    "mantenimiento de válvulas",
    "calibración de instrumentos",
    "Bahía Blanca",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: SITE_URL,
    siteName: empresa.nombre,
    title: `${empresa.nombre} — Automatización e instrumentación industrial`,
    description: DESCRIPCION_SITIO,
  },
  twitter: {
    card: "summary_large_image",
    title: `${empresa.nombre} — Automatización e instrumentación industrial`,
    description: DESCRIPCION_SITIO,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const navegacion = await getNavegacionDinamica();

  return (
    <html lang="es" className={`${plexSans.variable} h-full`}>
      <body className="flex min-h-full flex-col">
        <JsonLd schema={schemaOrganizacion()} />
        <JsonLd schema={schemaSitio()} />
        <ScrollToTop />
        <Medidor />
        <Header navegacion={navegacion} />
        <MotionProvider>
          <main className="flex-1">{children}</main>
        </MotionProvider>
        <Footer navegacion={navegacion} />
        <WhatsAppFab />
      </body>
    </html>
  );
}
