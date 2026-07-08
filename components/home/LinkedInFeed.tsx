import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { linkedin } from "@/content/home";

/**
 * Cierre del Inicio: últimas publicaciones de LinkedIn embebidas + CTA a la
 * página de la empresa (docs/07).
 */
export function LinkedInFeed() {
  return (
    <Section variant="subtle">
      <SectionHeading title="Novedades en LinkedIn" align="center" />
      <div className="mt-10 flex flex-wrap justify-center gap-6">
        {linkedin.posts.map((post) => (
          <iframe
            key={post.embedUrl}
            src={post.embedUrl}
            title={post.title}
            height="688"
            width="504"
            className="max-w-full border-0"
            allowFullScreen
          />
        ))}
      </div>
      <div className="mt-10 flex justify-center">
        <Button
          href={linkedin.companyUrl}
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
