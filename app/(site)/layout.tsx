import type { Metadata } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import "../globals.css";
import { Header } from "@/components/layout/Header/Header";
import { Footer } from "@/components/layout/Footer/Footer";
import { ScrollToTop } from "@/components/common/ScrollToTop";
import { MotionProvider } from "@/components/common/MotionProvider";
import { empresa } from "@/content/empresa";
import { getNavegacionDinamica } from "@/lib/cms/navegacion";

const plexSans = IBM_Plex_Sans({
  variable: "--font-plex",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const revalidate = 3600;

export const metadata: Metadata = {
  title: {
    default: `${empresa.nombre} — Automatización e instrumentación industrial`,
    template: `%s · ${empresa.nombreCorto}`,
  },
  description:
    "Representantes de EMERSON Automation Solutions en Bahía Blanca y la zona. Soluciones de automatización, instrumentación y control de procesos para la industria.",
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
        <ScrollToTop />
        <Header navegacion={navegacion} />
        <MotionProvider>
          <main className="flex-1">{children}</main>
        </MotionProvider>
        <Footer navegacion={navegacion} />
      </body>
    </html>
  );
}
