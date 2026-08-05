"use client";

import { useActionState } from "react";
import { iniciarSesion } from "@/lib/cms/mutations/auth";
import type { ResultadoAccion } from "@/lib/cms/types";

const estadoInicial: ResultadoAccion | null = null;

export function LoginForm() {
  const [estado, accion, enviando] = useActionState(iniciarSesion, estadoInicial);

  return (
    <form action={accion} className="flex flex-col gap-6">
      <div className="flex flex-col gap-2">
        <label htmlFor="email" className="text-lg font-semibold text-text">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="username"
          className="h-14 rounded-md border-2 border-border bg-surface px-4 text-lg text-text focus:border-primary focus:outline-none"
          placeholder="tu@syriusingenieria.com.ar"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="password" className="text-lg font-semibold text-text">
          Contraseña
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          autoComplete="current-password"
          className="h-14 rounded-md border-2 border-border bg-surface px-4 text-lg text-text focus:border-primary focus:outline-none"
        />
      </div>

      {estado && !estado.ok ? (
        <p role="alert" className="text-base font-medium text-error">
          {estado.error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={enviando}
        className="h-14 rounded-md bg-primary text-lg font-semibold text-text-invert transition-colors hover:bg-primary-600 disabled:opacity-60"
      >
        {enviando ? "Entrando…" : "Entrar"}
      </button>
    </form>
  );
}
