"use client";

import { useActionState, useState } from "react";
import { useRouter } from "next/navigation";
import { Campo, claseInput } from "@/components/admin/Campo";
import { BotonAdmin } from "@/components/admin/BotonAdmin";
import { SubidorImagen } from "@/components/admin/SubidorImagen";
import { LogoCard } from "@/components/empresa/LogoCard";
import { urlDeImagen } from "@/lib/cms/storage";
import type { Cliente, ResultadoAccion } from "@/lib/cms/types";

type ClienteFormularioProps = {
  cliente?: Cliente;
  accion: (prevState: ResultadoAccion | null, formData: FormData) => Promise<ResultadoAccion>;
};

const estadoInicial: ResultadoAccion | null = null;

export function ClienteFormulario({ cliente, accion }: ClienteFormularioProps) {
  const router = useRouter();
  const [nombre, setNombre] = useState(cliente?.nombre ?? "");
  const [invertir, setInvertir] = useState(cliente?.invertir ?? false);
  const [escala, setEscala] = useState(cliente?.escala ?? 1);
  const [previewLogo, setPreviewLogo] = useState<string | null>(null);
  const [estado, ejecutarAccion, enviando] = useActionState(accion, estadoInicial);

  const logoAMostrar = previewLogo ?? (cliente ? urlDeImagen(cliente.logo) : null);

  return (
    <div className="flex flex-col gap-10">
      <form action={ejecutarAccion} className="flex max-w-[45rem] flex-col gap-6">
        <SubidorImagen
          name="logo"
          label="Logo de la empresa"
          ayuda="Preferentemente con fondo transparente o blanco. Se muestra siempre sobre una tarjeta blanca, así que logos de cualquier color quedan bien."
          rutaActual={cliente?.logo}
          onCambio={(archivo) => {
            if (previewLogo) URL.revokeObjectURL(previewLogo);
            setPreviewLogo(archivo ? URL.createObjectURL(archivo) : null);
          }}
        />
        {estado && !estado.ok && estado.campo === "logo" ? (
          <p role="alert" className="text-base font-medium text-error">
            {estado.error}
          </p>
        ) : null}

        <Campo
          label="Nombre de la empresa"
          htmlFor="nombre"
          ayuda="No se muestra como texto en el sitio, pero se usa como texto alternativo del logo (accesibilidad y buscadores)."
          error={estado && !estado.ok && !estado.campo ? estado.error : undefined}
        >
          <input
            id="nombre"
            name="nombre"
            type="text"
            required
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            className={claseInput}
          />
        </Campo>

        <div className="flex items-center gap-3">
          <input
            id="invertir"
            name="invertir"
            type="checkbox"
            checked={invertir}
            onChange={(e) => setInvertir(e.target.checked)}
            className="h-6 w-6 rounded border-2 border-border accent-primary"
          />
          <label htmlFor="invertir" className="text-lg font-medium text-text">
            Invertir colores del logo
          </label>
        </div>
        <p className="-mt-4 text-base text-text-muted">
          Activalo si el logo es blanco (pensado para fondos oscuros) — en la vista previa de
          abajo vas a ver si hace falta.
        </p>

        <Campo
          label="Tamaño del logo"
          htmlFor="escala"
          ayuda='Algunos logos se ven más chicos que otros al lado — subí este valor si "Tamaño del logo" queda chico en la vista previa.'
        >
          <div className="flex items-center gap-4">
            <input
              id="escala"
              name="escala"
              type="range"
              min={0.5}
              max={3}
              step={0.05}
              value={escala}
              onChange={(e) => setEscala(Number(e.target.value))}
              className="h-3 w-full accent-primary"
            />
            <span className="w-16 shrink-0 text-lg font-semibold text-text">
              {escala.toFixed(2)}×
            </span>
          </div>
        </Campo>

        <div className="flex gap-3 pt-2">
          <BotonAdmin type="submit" disabled={enviando}>
            {enviando ? "Guardando…" : "Guardar"}
          </BotonAdmin>
          <BotonAdmin
            type="button"
            variant="ghost"
            onClick={() => router.push("/admin/clientes")}
            disabled={enviando}
          >
            Cancelar
          </BotonAdmin>
        </div>
      </form>

      <div className="overflow-hidden rounded-lg border-2 border-border">
        <p className="border-b-2 border-border bg-bg-subtle px-5 py-3 text-base font-semibold text-text-muted">
          Así se va a ver en la página Empresa
        </p>
        <div className="flex justify-center bg-bg-subtle p-8">
          {logoAMostrar ? (
            <div className="w-48">
              <LogoCard
                nombre={nombre || "Nombre de la empresa"}
                logo={logoAMostrar}
                invertir={invertir}
                escala={escala}
                unoptimized={Boolean(previewLogo)}
              />
            </div>
          ) : (
            <p className="py-16 text-lg text-text-muted">Elegí un logo arriba para ver la vista previa.</p>
          )}
        </div>
      </div>
    </div>
  );
}
