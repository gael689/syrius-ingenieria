import type { Metadata } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import "../../globals.css";

const plexSans = IBM_Plex_Sans({
  variable: "--font-plex",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

/**
 * Layout raíz propio para `/admin/**` (Next permite más de un layout raíz
 * usando route groups — ver docs/plan-panel-admin.md punto 6). Sin Header
 * ni Footer del sitio público: el panel arma su propia navegación en
 * `AdminShell`, dentro del grupo `(panel)`.
 */
export const metadata: Metadata = {
  title: {
    default: "Panel · SYRIUS Ingeniería SRL",
    template: "%s · Panel · SYRIUS Ingeniería SRL",
  },
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${plexSans.variable} h-full`}>
      <body className="min-h-screen bg-bg-subtle text-text">{children}</body>
    </html>
  );
}
