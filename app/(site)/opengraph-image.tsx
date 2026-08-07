import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { empresa } from "@/content/empresa";

/**
 * Imagen de vista previa que se muestra al compartir el Inicio por WhatsApp,
 * LinkedIn, Slack o X: la foto real de la oficina de SYRIUS (la misma del
 * Hero, con el cartel "SYRIUS ingeniería" de la pared) con el isotipo en
 * blanco encima.
 *
 * La tipografía se carga a mano desde `assets/fonts`. Sin esto el generador
 * cae a una fuente por defecto que se ve fina y genérica, nada que ver con
 * los títulos del sitio. Tiene que ser TTF/OTF/WOFF — woff2 no está soportado,
 * y los archivos que deja `next/font` son todos woff2. Va solo el peso Bold:
 * el bundle completo (fuentes e imágenes incluidas) no puede pasar los 500 KB.
 *
 * El logo va pre-convertido a blanco (`assets/og/syrius-logo-white.png`,
 * mismo truco que el CSS `brightness(0) invert(1)` de `Logo.tsx`) porque
 * satori no soporta `filter` sobre `<img>`.
 *
 * OJO: satori no soporta el shorthand `inset`. Las capas de overlay usan
 * `top/left/right/bottom` explícitos — con `inset` quedan invisibles y sin
 * avisar (no tira error, la imagen sale sin overlay).
 */
export const alt =
  "SYRIUS Ingeniería SRL — Automatización, válvulas e instrumentación industrial en Bahía Blanca";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const plexBold = readFileSync(join(process.cwd(), "assets/fonts/IBMPlexSans-Bold.ttf"));
const logoWhite = readFileSync(join(process.cwd(), "assets/og/syrius-logo-white.png"));
const oficina = readFileSync(join(process.cwd(), "public/images/home/hero-oficina.jpg"));

const logoUri = `data:image/png;base64,${logoWhite.toString("base64")}`;
const oficinaUri = `data:image/jpeg;base64,${oficina.toString("base64")}`;

/** Celeste de marca (`--color-primary` derivado, ver globals.css). */
const CELESTE = "#9fc3e8";

/** 1080×298 real del archivo en `public/logo/`. */
const LOGO_ASPECT = 298 / 1080;
const LOGO_WIDTH = 420;
const LOGO_HEIGHT = Math.round(LOGO_WIDTH * LOGO_ASPECT);

const linkedinDisplay = empresa.linkedin
  .replace(/^https?:\/\/(www\.)?/, "")
  .replace(/\/posts\/?.*$/, "")
  .replace(/\/$/, "");

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          fontFamily: "Plex",
          color: "#ffffff",
        }}
      >
        <img
          src={oficinaUri}
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />

        {/* Oscurecido base parejo, para que el texto sea legible en toda la foto. */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            display: "flex",
            backgroundColor: "rgba(8,26,45,0.72)",
          }}
        />
        {/* Refuerzo del lado izquierdo (donde va el texto), se disuelve hacia
            la derecha para dejar algo de la foto a la vista. */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            display: "flex",
            backgroundImage:
              "linear-gradient(105deg, rgba(8,26,45,0.72) 0%, rgba(8,26,45,0.55) 34%, rgba(8,26,45,0.2) 58%, rgba(8,26,45,0) 76%)",
          }}
        />
        {/* Refuerzo arriba/abajo, para el eyebrow y la franja de contacto. */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            display: "flex",
            backgroundImage:
              "linear-gradient(180deg, rgba(8,26,45,0.35) 0%, rgba(8,26,45,0) 30%, rgba(8,26,45,0) 62%, rgba(8,26,45,0.75) 100%)",
          }}
        />

        <div
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
          }}
        >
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
              <span style={{ fontSize: 24, color: CELESTE, letterSpacing: 1.5 }}>
                Representantes de EMERSON Automation Solutions
              </span>
            </div>

            <img src={logoUri} width={LOGO_WIDTH} height={LOGO_HEIGHT} style={{ marginTop: 30 }} />

            <span
              style={{
                fontSize: 34,
                lineHeight: 1.35,
                marginTop: 28,
                maxWidth: 760,
                color: "#f0f4f9",
              }}
            >
              Soluciones de automatización e instrumentación para la industria
            </span>
          </div>

          {/*
            Franja de contacto en dos renglones: con mail y LinkedIn sumados
            no entran cómodos en uno solo sin achicar la letra hasta perder
            legibilidad. Cada dato lleva `nowrap`: sin eso se parten en dos
            renglones y se montan sobre los separadores.
          */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 10,
              padding: "24px 76px",
              backgroundColor: "rgba(8,26,45,0.5)",
              borderTop: `3px solid ${CELESTE}`,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 26, fontSize: 25 }}>
              <span style={{ whiteSpace: "nowrap" }}>{empresa.telefono}</span>
              <span style={{ color: "#5f7fa3" }}>|</span>
              <span style={{ whiteSpace: "nowrap" }}>{empresa.email}</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 26, fontSize: 21, color: "#c7d6e6" }}>
              <span style={{ whiteSpace: "nowrap" }}>{linkedinDisplay}</span>
              <span style={{ color: "#4d6b8c" }}>|</span>
              <span style={{ whiteSpace: "nowrap" }}>Chile 542, Bahía Blanca</span>
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Plex", data: plexBold, weight: 700, style: "normal" }],
    }
  );
}
