import { empresa } from "@/content/empresa";

/** Mapa de Google embebido (iframe, sin API key) con la ubicación de Syrius. */
export function ContactMap() {
  return (
    <div className="overflow-hidden rounded-md border border-border">
      <iframe
        src={empresa.mapaEmbedUrl}
        width="100%"
        height="360"
        style={{ border: 0, display: "block" }}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Ubicación de SYRIUS Ingeniería SRL"
      />
    </div>
  );
}
