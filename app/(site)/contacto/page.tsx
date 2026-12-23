import type { Metadata } from "next";
import { Suspense } from "react";
import { metadataPagina } from "@/lib/seo/metadata";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/layout/Container";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactFormDesdeUrl } from "@/components/contact/ContactFormDesdeUrl";
import { ContactInfo } from "@/components/contact/ContactInfo";
import { ContactMap } from "@/components/contact/ContactMap";
import { Reveal } from "@/components/common/Reveal";
import { FAQ } from "@/components/common/FAQ";
import { contactoPagina } from "@/content/contacto";
import { faq } from "@/content/faq";
import { JsonLd } from "@/components/seo/JsonLd";
import { schemaFaq, schemaBreadcrumb } from "@/lib/seo/schemas";

export const metadata: Metadata = metadataPagina({
  titulo: "Contacto",
  descripcion:
    "Contactate con SYRIUS Ingeniería SRL en Chile 542, Bahía Blanca. Teléfono, email, WhatsApp, ubicación y formulario de consulta técnica.",
  ruta: "/contacto",
  imagen: "/images/contacto/contacto.jpg",
});

export default function ContactoPage() {
  return (
    <>
      <JsonLd schema={schemaFaq(faq)} />
      <JsonLd
        schema={schemaBreadcrumb([
          { nombre: "Inicio", ruta: "/" },
          { nombre: "Contacto", ruta: "/contacto" },
        ])}
      />

      <PageHeader
        title={contactoPagina.title}
        lead={contactoPagina.lead}
        image="/images/contacto/contacto.jpg"
        imageAlt="Contacto SYRIUS Ingeniería SRL"
        imagePosition="object-center md:object-[60%_40%]"
      />

      <section className="bg-tint-panel py-14 md:py-20">
        <Container>
          <Reveal className="grid gap-12 lg:grid-cols-2">
            <div className="order-1 lg:order-2">
              <Suspense fallback={<ContactForm />}>
                <ContactFormDesdeUrl />
              </Suspense>
            </div>

            <div className="order-2 flex flex-col gap-8 lg:order-1">
              <ContactInfo />
              <ContactMap />
            </div>
          </Reveal>
        </Container>
      </section>

      <FAQ preguntas={faq} variant="subtle" />
    </>
  );
}
