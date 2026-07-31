import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: __dirname,
  },
  allowedDevOrigins: ["192.168.56.1"],
  // "Traductores I/P" era un error de traducción: son TRANSDUCTORES. La ruta
  // vieja ya estaba publicada, así que se redirige en vez de romperse.
  async redirects() {
    return [
      {
        source: "/productos/elementos-finales-de-control/instrumentacion/traductores-ip",
        destination: "/productos/elementos-finales-de-control/instrumentacion/transductores-ip",
        permanent: true,
      },
    ];
  },
  images: {
    // Fotos subidas desde el panel (bucket "media"). Wildcard porque el
    // subdominio del proyecto de Supabase todavía no existe (no hay cuenta
    // creada) — cuando se cree, se puede acotar a ese host puntual.
    remotePatterns: [{ protocol: "https", hostname: "*.supabase.co", pathname: "/storage/v1/object/public/**" }],
  },
};
export default nextConfig;
