import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactMap } from "@/components/contact/ContactMap";
import { contactoPagina } from "@/content/contacto";
import { empresa } from "@/content/empresa";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Contactate con Syrius Ingeniería: dirección, ubicación y formulario de consulta.",
};

export default function ContactoPage() {
  return (
    <>
      <PageHeader
        title={contactoPagina.title}
        lead={contactoPagina.lead}
        image="/images/contacto/contacto.jpg"
        imageAlt="Contacto Syrius Ingeniería"
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-2">
              <h2 className="text-h3 font-semibold text-text">Dirección</h2>
              <p className="text-body text-text-muted">{empresa.direccion}</p>
            </div>

            <ContactMap />

            <Button
              href={empresa.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              className="w-fit"
            >
              Seguinos en LinkedIn
              <Icon name="arrowRight" size={18} />
            </Button>
          </div>

          <ContactForm />
        </div>
      </Section>
    </>
  );
}
