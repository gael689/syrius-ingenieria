import { ImageResponse } from "next/og";

/**
 * Imagen de vista previa que se muestra al compartir cualquier página del
 * sitio por WhatsApp, LinkedIn, Slack o X.
 *
 * Se genera por código en vez de ser un archivo fijo: así nunca se
 * desactualiza y no depende de que alguien mantenga un .png a mano. Está
 * armada solo con tipografía y los colores de marca (`app/globals.css`)
 * porque el logo pesa 671 KB y el límite del generador es 500 KB.
 */
export const alt =
  "SYRIUS Ingeniería SRL — Automatización, válvulas e instrumentación industrial en Bahía Blanca";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          backgroundColor: "#123863",
          backgroundImage:
            "linear-gradient(135deg, #123863 0%, #0c2743 55%, #081a2d 100%)",
        }}
      >
        {/* Marca */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 16 }}>
            <span
              style={{
                fontSize: 76,
                fontWeight: 700,
                color: "#ffffff",
                letterSpacing: "-0.02em",
              }}
            >
              SYRIUS
            </span>
            <span style={{ fontSize: 44, fontWeight: 400, color: "#9fc3e8" }}>
              Ingeniería SRL
            </span>
          </div>
          <div
            style={{
              width: 132,
              height: 6,
              marginTop: 28,
              borderRadius: 999,
              backgroundColor: "#9fc3e8",
            }}
          />
        </div>

        {/* Propuesta de valor */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <span
            style={{
              fontSize: 52,
              fontWeight: 600,
              color: "#ffffff",
              lineHeight: 1.25,
              maxWidth: 940,
            }}
          >
            Automatización, válvulas e instrumentación para la industria
          </span>
          <span style={{ fontSize: 30, color: "#cbd9e8", lineHeight: 1.4 }}>
            Representantes de EMERSON Automation Solutions
          </span>
        </div>

        {/* Pie */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
            fontSize: 27,
            color: "#9fc3e8",
          }}
        >
          <span>Bahía Blanca, Argentina</span>
          <span style={{ color: "#4d6b8c" }}>•</span>
          <span>syriusingenieria.com.ar</span>
        </div>
      </div>
    ),
    size
  );
}
