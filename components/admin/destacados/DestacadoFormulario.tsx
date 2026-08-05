"use client";

import { useActionState, useState } from "react";
import { useRouter } from "next/navigation";
import { Campo, claseInput, claseTextarea } from "@/components/admin/Campo";
import { BotonAdmin } from "@/components/admin/BotonAdmin";
import { SubidorImagen } from "@/components/admin/SubidorImagen";
import { DestacadoCard } from "@/components/emerson/DestacadoCard";
import { urlDeImagen } from "@/lib/cms/storage";
import type { ProductoDestacado, ResultadoAccion } from "@/lib/cms/types";

type DestacadoFormularioProps = {
  destacado?: ProductoDestacado;
  accion: (prevState: ResultadoAccion | null, formData: FormData) => Promise<ResultadoAccion>;
};

const estadoInicial: ResultadoAccion | null = null;

export function DestacadoFormulario({ destacado, accion }: DestacadoFormularioProps) {
  const router = useRouter();
  const [nombre, setNombre] = useState(destacado?.nombre ?? "");
  const [descripcion, setDescripcion] = useState(destacado?.descripcion ?? "");
  const [previewImagen, setPreviewImagen] = useState<string | null>(null);
  const [estado, ejecutarAccion, enviando] = useActionState(accion, estadoInicial);

  return (
    <div className="flex flex-col gap-10">
      <form action={ejecutarAccion} className="flex max-w-[45rem] flex-col gap-6">
        <SubidorImagen
          name="imagen"
          label="Foto del producto"
          ayuda="Idealmente la foto oficial del producto sobre fondo blanco, como las que ya se usan en esta sección."
          rutaActual={destacado?.imagen}
          onCambio={(archivo) => {
            if (previewImagen) URL.revokeObjectURL(previewImagen);
            setPreviewImagen(archivo ? URL.createObjectURL(archivo) : null);
          }}
        />
        {estado && !estado.ok && estado.campo === "imagen" ? (
          <p role="alert" className="text-base font-medium text-error">
            {estado.error}
          </p>
        ) : null}

        <Campo
          label="Nombre del producto"
          htmlFor="nombre"
          ayuda='Ej. "Fisher™ FIELDVUE™ DVC7K". Aparece como título de la tarjeta.'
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

        <Campo
          label="Descripción corta"
          htmlFor="descripcion"
          ayuda="Uno o dos renglones. Aparece debajo del nombre, en la tarjeta."
        >
          <textarea
            id="descripcion"
            name="descripcion"
            required
            rows={3}
            value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)}
            className={claseTextarea}
          />
        </Campo>

        <div className="flex gap-3 pt-2">
          <BotonAdmin type="submit" disabled={enviando}>
            {enviando ? "Guardando…" : "Guardar"}
          </BotonAdmin>
          <BotonAdmin
            type="button"
            variant="ghost"
            onClick={() => router.push("/admin/destacados")}
            disabled={enviando}
          >
            Cancelar
          </BotonAdmin>
        </div>
      </form>

      <div className="overflow-hidden rounded-lg border-2 border-border">
        <p className="border-b-2 border-border bg-bg-subtle px-5 py-3 text-base font-semibold text-text-muted">
          Así se va a ver en el carrusel de /emerson
        </p>
        <div className="flex justify-center bg-bg-subtle p-8">
          {previewImagen || destacado?.imagen ? (
            <div className="w-full max-w-xs">
              <DestacadoCard
                nombre={nombre || "Nombre del producto"}
                descripcion={descripcion || "La descripción corta aparece acá."}
                image={previewImagen ?? urlDeImagen(destacado!.imagen)}
                unoptimized={Boolean(previewImagen)}
              />
            </div>
          ) : (
            <p className="py-16 text-lg text-text-muted">Elegí una foto arriba para ver la vista previa.</p>
          )}
        </div>
      </div>
    </div>
  );
}
