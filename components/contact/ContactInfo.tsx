import type { ReactNode } from "react";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import type { IconName } from "@/components/ui/Icon";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";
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

      <div className="flex flex-wrap items-center gap-3">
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

        {empresa.whatsapp ? (
          <Link
            href={`https://wa.me/${empresa.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Escribinos por WhatsApp"
            className="grid h-11 w-11 place-items-center rounded-full bg-[#25D366] text-white transition-colors hover:bg-[#1EBE5D]"
          >
            <WhatsAppIcon className="h-6 w-6" />
          </Link>
        ) : null}
      </div>
    </div>
  );
}
