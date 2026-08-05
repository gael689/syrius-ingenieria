import type { MetadataRoute } from "next";
import { urlAbsoluta } from "@/lib/site";

/**
 * Permite indexar todo el sitio público y bloquea el panel. `/admin` ya está
 * protegido por sesión (proxy.ts) y marcado `noindex` en su layout; esto es la
 * tercera capa, la que evita que siquiera se lo intente rastrear.
 *
 * Los bots de motores generativos (ChatGPT, Perplexity, Claude, Gemini) quedan
 * explícitamente permitidos: que el sitio pueda ser leído y citado por ellos es
 * justamente el objetivo de GEO.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: "/admin",
      },
      {
        userAgent: ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "PerplexityBot", "ClaudeBot", "Claude-Web", "Google-Extended"],
        allow: "/",
        disallow: "/admin",
      },
    ],
    sitemap: urlAbsoluta("/sitemap.xml"),
    host: urlAbsoluta("/"),
  };
}
