"use client";

import { useState } from "react";
import type { ChangeEvent, FormEvent, ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { registrarEvento } from "@/lib/analitica/registrar";
import { enviarConsultaContacto } from "@/lib/mail/contacto";

type FormValues = {
  nombre: string;
  telefono: string;
  email: string;
  empresa: string;
  asunto: string;
  consulta: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const initialValues: FormValues = {
  nombre: "",
  telefono: "",
  email: "",
  empresa: "",
  asunto: "",
  consulta: "",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (!values.nombre.trim()) errors.nombre = "Ingresá tu nombre.";
  if (!values.email.trim()) {
    errors.email = "Ingresá tu email.";
  } else if (!EMAIL_RE.test(values.email)) {
    errors.email = "Ingresá un email válido.";
  }
  if (!values.asunto.trim()) errors.asunto = "Ingresá un asunto.";
  if (!values.consulta.trim()) errors.consulta = "Contanos tu consulta.";
  return errors;
}

const inputClass =
  "w-full rounded-sm border border-primary/40 bg-surface px-4 py-2.5 text-body text-text transition-colors focus:border-primary focus:outline-none";

function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={htmlFor} className="text-small font-medium text-text">
        {label}
      </label>
      {children}
      {error ? <span className="text-small text-error">{error}</span> : null}
    </div>
  );
}

/**
 * Formulario de contacto (docs/07). Valida en cliente y envía la consulta
 * por mail vía el Server Action `enviarConsultaContacto` (Resend).
 */
export function ContactForm({ asuntoInicial = "" }: { asuntoInicial?: string }) {
  const [values, setValues] = useState<FormValues>({ ...initialValues, asunto: asuntoInicial });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [errorEnvio, setErrorEnvio] = useState<string | null>(null);

  function handleChange(field: keyof FormValues) {
    return (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setValues((v) => ({ ...v, [field]: e.target.value }));
    };
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setEnviando(true);
    setErrorEnvio(null);
    const resultado = await enviarConsultaContacto(values);
    setEnviando(false);

    if (resultado.ok) {
      registrarEvento("formulario");
      setSubmitted(true);
    } else {
      setErrorEnvio(resultado.error);
    }
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-start gap-3 border-2 border-primary bg-primary-50 p-8 md:p-10">
        <Icon name="check" size={28} className="text-primary" />
        <p className="text-h3 font-semibold text-text">¡Gracias por escribirnos!</p>
        <p className="text-body text-text-muted">
          Recibimos tu consulta. Un especialista te va a responder a la brevedad.
        </p>
        <button
          type="button"
          onClick={() => {
            setValues(initialValues);
            setErrors({});
            setSubmitted(false);
          }}
          className="text-small font-medium text-primary hover:underline"
        >
          Enviar otra consulta
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="flex flex-col gap-5 border-2 border-primary bg-surface p-6 shadow-sm md:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Nombre *" htmlFor="nombre" error={errors.nombre}>
          <input
            id="nombre"
            type="text"
            value={values.nombre}
            onChange={handleChange("nombre")}
            className={inputClass}
          />
        </Field>
        <Field label="Teléfono" htmlFor="telefono">
          <input
            id="telefono"
            type="tel"
            value={values.telefono}
            onChange={handleChange("telefono")}
            className={inputClass}
          />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Email *" htmlFor="email" error={errors.email}>
          <input
            id="email"
            type="email"
            value={values.email}
            onChange={handleChange("email")}
            className={inputClass}
          />
        </Field>
        <Field label="Empresa" htmlFor="empresa">
          <input
            id="empresa"
            type="text"
            value={values.empresa}
            onChange={handleChange("empresa")}
            className={inputClass}
          />
        </Field>
      </div>

      <Field label="Asunto *" htmlFor="asunto" error={errors.asunto}>
        <input
          id="asunto"
          type="text"
          value={values.asunto}
          onChange={handleChange("asunto")}
          className={inputClass}
        />
      </Field>

      <Field label="Consulta *" htmlFor="consulta" error={errors.consulta}>
        <textarea
          id="consulta"
          rows={5}
          value={values.consulta}
          onChange={handleChange("consulta")}
          className={inputClass}
        />
      </Field>

      {errorEnvio ? <p className="text-small text-error">{errorEnvio}</p> : null}

      <div className="flex justify-end">
        <Button type="submit" size="lg" disabled={enviando}>
          {enviando ? "Enviando..." : "Enviar"}
        </Button>
      </div>
    </form>
  );
}
