"use client";

import { useActionState, useState } from "react";
import { useRouter } from "next/navigation";
import { Campo, claseInput, claseTextarea } from "@/components/admin/Campo";
import { BotonAdmin } from "@/components/admin/BotonAdmin";
import { VistaPreviaServicio } from "@/components/admin/servicios/VistaPreviaServicio";
import { generarSlug } from "@/lib/cms/slug";
import type { Servicio, ResultadoAccion } from "@/lib/cms/types";

type ServicioFormularioProps = {
  servicio?: Servicio;
  accion: (prevState: ResultadoAccion | null, formData: FormData) => Promise<ResultadoAccion>;
};

const estadoInicial: ResultadoAccion | null = null;

export function ServicioFormulario({ servicio, accion }: ServicioFormularioProps) {
  const router = useRouter();
  const esEdicion = Boolean(servicio);

  const [titulo, setTitulo] = useState(servicio?.titulo ?? "");
  const [slug, setSlug] = useState(servicio?.slug ?? "");
  const [slugTocado, setSlugTocado] = useState(esEdicion);
  const [texto, setTexto] = useState(servicio?.texto ?? "");
  const [bulletsTexto, setBulletsTexto] = useState((servicio?.bullets ?? []).join("\n"));

  const [estado, ejecutarAccion, enviando] = useActionState(accion, estadoInicial);

  function alCambiarTitulo(valor: string) {
    setTitulo(valor);
    if (!slugTocado) setSlug(generarSlug(valor));
  }

  const bullets = bulletsTexto
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);

  return (
    <div className="flex flex-col gap-10">
      <form action={ejecutarAccion} className="flex max-w-[45rem] flex-col gap-6">
        {servicio?.texto_bloqueado ? (
          <div className="rounded-md border-2 border-primary bg-primary-50 px-5 py-4">
            <p className="text-lg font-semibold text-primary">
              El texto principal de este servicio es parte de lo acordado con Syrius.
            </p>
            <p className="mt-1 text-base text-text-muted">
              Podés editarlo si hace falta, pero tratá de no cambiarle el sentido.
            </p>
          </div>
        ) : null}

        <Campo
          label="Título"
          htmlFor="titulo"
          ayuda="El nombre del servicio. Aparece como título grande en su sección de la página Servicios y en el menú de arriba."
          error={estado && !estado.ok && !estado.campo ? estado.error : undefined}
        >
          <input
            id="titulo"
            name="titulo"
            type="text"
            required
            value={titulo}
            onChange={(e) => alCambiarTitulo(e.target.value)}
            className={claseInput}
            placeholder='Ej. "Mantenimiento de Válvulas"'
          />
        </Campo>

        <Campo
          label="Dirección de la página"
          htmlFor="slug"
          ayuda="Se completa sola a partir del título. Solo tocala si necesitás una dirección puntual — cambiarla en un servicio que ya está publicado puede romper links que la gente ya tiene guardados."
          error={estado && !estado.ok && estado.campo === "slug" ? estado.error : undefined}
        >
          <input
            id="slug"
            name="slug"
            type="text"
            required
            value={slug}
            onChange={(e) => {
              setSlugTocado(true);
              setSlug(e.target.value);
            }}
            className={claseInput}
          />
        </Campo>

        <Campo
          label="Texto principal"
          htmlFor="texto"
          ayuda="El párrafo que se lee debajo del título, centrado. Ideal: 3 a 5 renglones."
          error={estado && !estado.ok && estado.campo === "texto" ? estado.error : undefined}
        >
          <textarea
            id="texto"
            name="texto"
            required
            rows={5}
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            className={claseTextarea}
          />
        </Campo>

        <Campo
          label="Qué incluye"
          htmlFor="bullets"
          ayuda="Un punto por línea (apretá Enter para pasar al siguiente). Aparecen como lista corta debajo del texto principal."
          error={estado && !estado.ok && estado.campo === "bullets" ? estado.error : undefined}
        >
          <textarea
            id="bullets"
            name="bullets"
            required
            rows={5}
            value={bulletsTexto}
            onChange={(e) => setBulletsTexto(e.target.value)}
            className={claseTextarea}
            placeholder={"Diagnóstico\nReparación\nCalibración"}
          />
        </Campo>

        <div className="flex gap-3 pt-2">
          <BotonAdmin type="submit" disabled={enviando}>
            {enviando ? "Guardando…" : "Guardar"}
          </BotonAdmin>
          <BotonAdmin
            type="button"
            variant="ghost"
            onClick={() => router.push("/admin/servicios")}
            disabled={enviando}
          >
            Cancelar
          </BotonAdmin>
        </div>
      </form>

      <VistaPreviaServicio titulo={titulo} texto={texto} bullets={bullets} />
    </div>
  );
}
