import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { empresa } from "@/content/empresa";

/**
 * Imagen de vista previa que se muestra al compartir cualquier página del
 * sitio por WhatsApp, LinkedIn, Slack o X.
 *
 * Se genera por código en vez de ser un archivo fijo: así los datos de
 * contacto salen de `content/empresa.ts` y nunca quedan desactualizados.
 *
 * La tipografía se carga a mano desde `assets/fonts`. Sin esto el generador
 * cae a una fuente por defecto que se ve fina y genérica, nada que ver con
 * los títulos del sitio. Tiene que ser TTF/OTF/WOFF — woff2 no está soportado,
 * y los archivos que deja `next/font` son todos woff2. Va solo el peso Bold:
 * el bundle completo (fuentes incluidas) no puede pasar los 500 KB.
 */
export const alt =
  "SYRIUS Ingeniería SRL — Automatización, válvulas e instrumentación industrial en Bahía Blanca";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const plexBold = readFileSync(join(process.cwd(), "assets/fonts/IBMPlexSans-Bold.ttf"));

/** Navy de marca (`--color-primary` en globals.css) y sus derivados. */
const NAVY = "#123863";
const NAVY_HONDO = "#081a2d";
const CELESTE = "#9fc3e8";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          backgroundColor: NAVY,
          backgroundImage: `linear-gradient(135deg, ${NAVY} 0%, #0c2743 55%, ${NAVY_HONDO} 100%)`,
          fontFamily: "Plex",
          color: "#ffffff",
        }}
      >
        {/* Cuerpo */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "0 76px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div style={{ width: 44, height: 5, backgroundColor: CELESTE, borderRadius: 999 }} />
            <span style={{ fontSize: 25, color: CELESTE, letterSpacing: 1.5 }}>
              Representantes de EMERSON Automation Solutions
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "baseline", gap: 20, marginTop: 26 }}>
            <span style={{ fontSize: 104, letterSpacing: -3 }}>SYRIUS</span>
            <span style={{ fontSize: 52, color: CELESTE }}>Ingeniería SRL</span>
          </div>

          <span
            style={{
              fontSize: 38,
              lineHeight: 1.3,
              marginTop: 22,
              // Fuerza el corte después de "instrumentación": con más ancho
              // entra "para" al final del primer renglón y queda huérfano.
              maxWidth: 800,
              color: "#e6eef7",
            }}
          >
            Automatización, válvulas e instrumentación para la industria
          </span>
        </div>

        {/*
          Franja de contacto. Cada dato lleva `nowrap`: sin eso se parten en dos
          renglones, se montan sobre los separadores y el último se sale del
          borde. La web no va acá — la plataforma ya muestra el dominio debajo
          de la imagen en cualquier preview, y sacarla es lo que hace que los
          otros tres datos entren cómodos.
        */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 30,
            padding: "28px 76px",
            backgroundColor: "rgba(255,255,255,0.07)",
            borderTop: `3px solid ${CELESTE}`,
            fontSize: 24,
            color: "#dce8f4",
          }}
        >
          <span style={{ whiteSpace: "nowrap" }}>{empresa.telefono}</span>
          <span style={{ color: "#4d6b8c" }}>|</span>
          <span style={{ whiteSpace: "nowrap" }}>{empresa.email}</span>
          <span style={{ color: "#4d6b8c" }}>|</span>
          <span style={{ whiteSpace: "nowrap" }}>Chile 542, Bahía Blanca</span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Plex", data: plexBold, weight: 700, style: "normal" }],
    }
  );
}
