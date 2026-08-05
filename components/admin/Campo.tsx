import type { ReactNode } from "react";

type CampoProps = {
  label: string;
  htmlFor: string;
  ayuda?: string;
  error?: string;
  children: ReactNode;
};

/**
 * Envoltorio de campo del panel: etiqueta grande + el control + texto de
 * ayuda permanente debajo (no un tooltip) + error si corresponde. Ver
 * docs/plan-panel-admin.md 6.1 — la ayuda no es opcional, es la que permite
 * que el formulario se entienda sin que nadie lo explique antes.
 */
export function Campo({ label, htmlFor, ayuda, error, children }: CampoProps) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={htmlFor} className="text-lg font-semibold text-text">
        {label}
      </label>
      {children}
      {ayuda ? <p className="text-base text-text-muted">{ayuda}</p> : null}
      {error ? (
        <p role="alert" className="text-base font-medium text-error">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export const claseInput =
  "h-14 w-full rounded-md border-2 border-border bg-surface px-4 text-lg text-text focus:border-primary focus:outline-none";

export const claseTextarea =
  "w-full rounded-md border-2 border-border bg-surface px-4 py-3 text-lg leading-relaxed text-text focus:border-primary focus:outline-none";
