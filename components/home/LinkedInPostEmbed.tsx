type LinkedInPostEmbedProps = {
  embedUrl: string;
  titulo: string;
};

/** Iframe de embed de un post de LinkedIn. Extraído de `LinkedInFeed.tsx` para reusarlo en la vista previa del panel (`/admin/linkedin`). */
export function LinkedInPostEmbed({ embedUrl, titulo }: LinkedInPostEmbedProps) {
  return (
    <iframe
      src={embedUrl}
      title={titulo}
      height="688"
      width="504"
      className="max-w-full border-0"
      allowFullScreen
    />
  );
}
