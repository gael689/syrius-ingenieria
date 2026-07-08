import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/layout/Section";
import { ContactForm } from "@/components/contact/ContactForm";
import { ContactInfo } from "@/components/contact/ContactInfo";
import { ContactMap } from "@/components/contact/ContactMap";
import { contactoPagina } from "@/content/contacto";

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
          <div className="order-1 lg:order-2">
            <ContactForm />
          </div>

          <div className="order-2 flex flex-col gap-8 lg:order-1">
            <ContactInfo />
            <ContactMap />
          </div>
        </div>
      </Section>
    </>
  );
}
