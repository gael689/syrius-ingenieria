import type { ReactNode } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import type { IconName } from "@/components/ui/Icon";
import { empresa } from "@/content/empresa";

function InfoItem({
  icon,
  label,
  children,
}: {
  icon: IconName;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="flex gap-3">
      <Icon name={icon} size={20} className="mt-0.5 shrink-0 text-primary" />
      <div className="flex flex-col gap-0.5">
        <span className="text-eyebrow uppercase text-text-muted">{label}</span>
        <div className="text-body text-text">{children}</div>
      </div>
    </div>
  );
}

/** Bloque de datos de contacto: dirección, email, teléfono y link a LinkedIn. */
export function ContactInfo() {
  return (
    <div className="flex flex-col gap-6">
      <SectionHeading eyebrow="Información corporativa" title="Datos de contacto" />

      <div className="flex flex-col gap-5">
        <InfoItem icon="mapPin" label="Dirección">
          {empresa.direccion}
        </InfoItem>
        <InfoItem icon="mail" label="Email">
          <a href={`mailto:${empresa.email}`} className="hover:text-primary hover:underline">
            {empresa.email}
          </a>
        </InfoItem>
        <InfoItem icon="phone" label="Teléfono">
          <a
            href={`tel:${empresa.telefono.replace(/\s+/g, "")}`}
            className="hover:text-primary hover:underline"
          >
            {empresa.telefono}
          </a>
        </InfoItem>
      </div>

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
  );
}
