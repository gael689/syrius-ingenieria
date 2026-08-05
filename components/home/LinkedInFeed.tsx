import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { LinkedInPostEmbed } from "@/components/home/LinkedInPostEmbed";
import { linkedinCompanyUrl } from "@/content/home";
import type { LinkedInPost } from "@/lib/cms/types";

/** Isotipo de LinkedIn (glifo oficial), en su azul de marca. */
function LinkedInGlyph() {
  return (
    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-md bg-[#0A66C2]">
      <svg width="26" height="26" viewBox="0 0 24 24" fill="#ffffff" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    </span>
  );
}

/**
 * Cierre del Inicio: últimas publicaciones de LinkedIn embebidas + CTA a la
 * página de la empresa (docs/07).
 */
export function LinkedInFeed({ posts }: { posts: LinkedInPost[] }) {
  return (
    <Section id="novedades-en-linkedin" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="bg-tint-panel pointer-events-none absolute inset-0"
      />
      <div className="relative flex flex-col items-center gap-3 text-center">
        <LinkedInGlyph />
        <h2 className="text-h1 font-bold text-text md:text-display">
          Novedades en LinkedIn
        </h2>
        <p className="max-w-[50ch] text-body text-text-muted">
          Seguí nuestra actividad y las últimas novedades de SYRIUS Ingeniería SRL.
        </p>
      </div>
      <div className="relative mt-10 flex flex-wrap justify-center gap-6">
        {posts.map((post) => (
          <LinkedInPostEmbed key={post.id} embedUrl={post.embed_url} titulo={post.titulo} />
        ))}
      </div>
      <div className="relative mt-10 flex justify-center">
        <Button
          href={linkedinCompanyUrl}
          target="_blank"
          rel="noopener noreferrer"
          variant="secondary"
          size="lg"
        >
          Seguinos en LinkedIn
          <Icon name="arrowRight" size={18} />
        </Button>
      </div>
    </Section>
  );
}
