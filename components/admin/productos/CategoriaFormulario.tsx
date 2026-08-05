"use client";

import { useActionState, useState } from "react";
import { useRouter } from "next/navigation";
import { Campo, claseInput, claseTextarea } from "@/components/admin/Campo";
import { BotonAdmin } from "@/components/admin/BotonAdmin";
import { SubidorImagen } from "@/components/admin/SubidorImagen";
import { SolutionCard } from "@/components/home/SolutionCard";
import { CategoriaDetalle } from "@/components/products/CategoriaDetalle";
import { urlDeImagen } from "@/lib/cms/storage";
import type { OpcionPadre, CtaEfectivo } from "@/lib/cms/categorias";
import type { Categoria, ResultadoAccion, TipoCategoria } from "@/lib/cms/types";

type CategoriaFormularioProps = {
  categoria?: Categoria;
  opcionesPadre: OpcionPadre[];
  padrePreseleccionado?: string;
  ctaHeredado: CtaEfectivo;
  accion: (prevState: ResultadoAccion | null, formData: FormData) => Promise<ResultadoAccion>;
};

const estadoInicial: ResultadoAccion | null = null;

export function CategoriaFormulario({
  categoria,
  opcionesPadre,
  padrePreseleccionado,
  ctaHeredado,
  accion,
}: CategoriaFormularioProps) {
  const router = useRouter();
  const [tipo, setTipo] = useState<TipoCategoria>((categoria?.tipo as TipoCategoria) ?? "rama");
  const [parentId, setParentId] = useState(categoria?.parent_id ?? padrePreseleccionado ?? "");
  const [nombre, setNombre] = useState(categoria?.nombre ?? "");
  const [resumen, setResumen] = useState(categoria?.resumen ?? "");
  const [tituloPagina, setTituloPagina] = useState(categoria?.titulo_pagina ?? "");
  const [lead, setLead] = useState(categoria?.lead ?? "");
  const [marca, setMarca] = useState(categoria?.marca ?? "");
  const [descripcion, setDescripcion] = useState(categoria?.descripcion ?? "");
  const [catalogoUrl, setCatalogoUrl] = useState(categoria?.catalogo_url ?? "");
  const [columnas, setColumnas] = useState<"2" | "3">(String(categoria?.columnas ?? 3) as "2" | "3");
  const [ctaTitulo, setCtaTitulo] = useState(categoria?.cta_titulo ?? "");
  const [ctaTexto, setCtaTexto] = useState(categoria?.cta_texto ?? "");
  const [previewImagen, setPreviewImagen] = useState<string | null>(null);

  const [estado, ejecutarAccion, enviando] = useActionState(accion, estadoInicial);

  const imagenAMostrar = previewImagen ?? (categoria ? urlDeImagen(categoria.imagen) : null);

  return (
    <div className="flex flex-col gap-10">
      <form action={ejecutarAccion} className="flex max-w-[45rem] flex-col gap-6">
        <Campo
          label="Tipo de categoría"
          htmlFor="tipo"
          ayuda='"Sección con subcategorías adentro" muestra una grilla de tarjetas (ej. Válvulas). "Página de producto" es una ficha final, con marca y link al catálogo (ej. Válvulas de Control).'
        >
          <div className="flex flex-col gap-3 sm:flex-row">
            {(
              [
                { valor: "rama", etiqueta: "Sección con subcategorías adentro" },
                { valor: "hoja", etiqueta: "Página de producto" },
              ] as const
            ).map((opcion) => (
              <label
                key={opcion.valor}
                className={`flex min-h-14 flex-1 cursor-pointer items-center justify-center rounded-md border-2 px-4 text-center text-lg font-semibold transition-colors ${
                  tipo === opcion.valor
                    ? "border-primary bg-primary-50 text-primary"
                    : "border-border text-text-muted"
                }`}
              >
                <input
                  type="radio"
                  name="tipo"
                  value={opcion.valor}
                  checked={tipo === opcion.valor}
                  onChange={() => setTipo(opcion.valor)}
                  className="sr-only"
                />
                {opcion.etiqueta}
              </label>
            ))}
          </div>
        </Campo>

        <Campo
          label="Está dentro de"
          htmlFor="parent_id"
          ayuda='Dejalo en "Primer nivel" si esta categoría aparece directo en /productos, sin estar adentro de otra.'
        >
          <select
            id="parent_id"
            name="parent_id"
            value={parentId}
            onChange={(e) => setParentId(e.target.value)}
            className={claseInput}
          >
            <option value="">— Primer nivel (aparece directo en /productos) —</option>
            {opcionesPadre.map((o) => (
              <option key={o.id} value={o.id}>
                {o.etiqueta}
              </option>
            ))}
          </select>
        </Campo>
        {estado && !estado.ok && estado.campo === "parent_id" ? (
          <p role="alert" className="-mt-4 text-base font-medium text-error">
            {estado.error}
          </p>
        ) : null}

        <SubidorImagen
          name="imagen"
          label="Foto"
          ayuda="Se usa como fondo del encabezado de la página y como imagen de la tarjeta."
          rutaActual={categoria?.imagen}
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
          label="Nombre"
          htmlFor="nombre"
          ayuda='Ej. "Válvulas de Control". Es el título de la tarjeta y, si no cargás un título de página aparte, también el título grande de la página.'
          error={estado && !estado.ok && estado.campo === "nombre" ? estado.error : undefined}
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
          label="Resumen de la tarjeta"
          htmlFor="resumen"
          ayuda="Un renglón corto. Aparece debajo del nombre, en la tarjeta que lleva a esta página."
        >
          <textarea
            id="resumen"
            name="resumen"
            rows={2}
            value={resumen}
            onChange={(e) => setResumen(e.target.value)}
            className={claseTextarea}
          />
        </Campo>

        <Campo
          label="Título de la página (opcional)"
          htmlFor="titulo_pagina"
          ayuda='Si lo dejás vacío, se usa el "Nombre" de arriba.'
        >
          <input
            id="titulo_pagina"
            name="titulo_pagina"
            type="text"
            value={tituloPagina}
            onChange={(e) => setTituloPagina(e.target.value)}
            className={claseInput}
          />
        </Campo>

        <Campo
          label="Bajada de la página (opcional)"
          htmlFor="lead"
          ayuda="El párrafo debajo del título grande, sobre la foto de portada."
        >
          <textarea
            id="lead"
            name="lead"
            rows={3}
            value={lead}
            onChange={(e) => setLead(e.target.value)}
            className={claseTextarea}
          />
        </Campo>

        <Campo label="Texto alternativo de la foto (opcional)" htmlFor="imagen_alt" ayuda='Para accesibilidad. Si lo dejás vacío, se usa el "Nombre".'>
          <input
            id="imagen_alt"
            name="imagen_alt"
            type="text"
            defaultValue={categoria?.imagen_alt ?? ""}
            className={claseInput}
          />
        </Campo>

        {tipo === "rama" ? (
          <Campo
            label="Columnas de la grilla"
            htmlFor="columnas"
            ayuda="Cuántas tarjetas entran por fila en pantallas grandes."
          >
            <select
              id="columnas"
              name="columnas"
              value={columnas}
              onChange={(e) => setColumnas(e.target.value as "2" | "3")}
              className={claseInput}
            >
              <option value="3">3 por fila</option>
              <option value="2">2 por fila</option>
            </select>
          </Campo>
        ) : (
          <>
            <Campo
              label="Marca"
              htmlFor="marca"
              ayuda='Ej. "Fisher", "Rosemount / Micro Motion".'
              error={estado && !estado.ok && estado.campo === "marca" ? estado.error : undefined}
            >
              <input
                id="marca"
                name="marca"
                type="text"
                value={marca}
                onChange={(e) => setMarca(e.target.value)}
                className={claseInput}
              />
            </Campo>

            <Campo
              label="Descripción de la marca"
              htmlFor="descripcion"
              ayuda='El párrafo con la descripción técnica. Escribí **así** (entre asteriscos dobles) las palabras que querés resaltar en negrita.'
              error={
                estado && !estado.ok && estado.campo === "descripcion" ? estado.error : undefined
              }
            >
              <textarea
                id="descripcion"
                name="descripcion"
                rows={5}
                value={descripcion}
                onChange={(e) => setDescripcion(e.target.value)}
                className={claseTextarea}
              />
            </Campo>

            <Campo
              label="Link al catálogo de EMERSON"
              htmlFor="catalogo_url"
              ayuda="La URL de la página del producto en emerson.com. Se abre en una pestaña nueva."
              error={
                estado && !estado.ok && estado.campo === "catalogo_url" ? estado.error : undefined
              }
            >
              <input
                id="catalogo_url"
                name="catalogo_url"
                type="url"
                value={catalogoUrl}
                onChange={(e) => setCatalogoUrl(e.target.value)}
                className={claseInput}
                placeholder="https://www.emerson.com/..."
              />
            </Campo>
          </>
        )}

        <details className="rounded-md border-2 border-border p-5">
          <summary className="cursor-pointer text-lg font-semibold text-text">
            Opciones avanzadas (botón de contacto y buscadores)
          </summary>
          <div className="mt-5 flex flex-col gap-6">
            <Campo
              label="Título del botón de contacto (opcional)"
              htmlFor="cta_titulo"
              ayuda={`Si lo dejás vacío, hereda el de la categoría de arriba: "${ctaHeredado.titulo}"`}
            >
              <input
                id="cta_titulo"
                name="cta_titulo"
                type="text"
                value={ctaTitulo}
                onChange={(e) => setCtaTitulo(e.target.value)}
                className={claseInput}
              />
            </Campo>
            <Campo
              label="Texto del botón de contacto (opcional)"
              htmlFor="cta_texto"
              ayuda={`Si lo dejás vacío, hereda: "${ctaHeredado.texto}"`}
            >
              <input
                id="cta_texto"
                name="cta_texto"
                type="text"
                value={ctaTexto}
                onChange={(e) => setCtaTexto(e.target.value)}
                className={claseInput}
              />
            </Campo>
            <Campo
              label="Título para buscadores (opcional)"
              htmlFor="seo_title"
              ayuda='Si lo dejás vacío, se usa el "Nombre".'
            >
              <input
                id="seo_title"
                name="seo_title"
                type="text"
                defaultValue={categoria?.seo_title ?? ""}
                className={claseInput}
              />
            </Campo>
            <Campo
              label="Descripción para buscadores (opcional)"
              htmlFor="seo_desc"
              ayuda='Si la dejás vacía, se usa la "Bajada de la página".'
            >
              <textarea
                id="seo_desc"
                name="seo_desc"
                rows={2}
                defaultValue={categoria?.seo_desc ?? ""}
                className={claseTextarea}
              />
            </Campo>
          </div>
        </details>

        <div className="flex gap-3 pt-2">
          <BotonAdmin type="submit" disabled={enviando}>
            {enviando ? "Guardando…" : "Guardar"}
          </BotonAdmin>
          <BotonAdmin
            type="button"
            variant="ghost"
            onClick={() => router.push("/admin/productos")}
            disabled={enviando}
          >
            Cancelar
          </BotonAdmin>
        </div>
      </form>

      <div className="flex flex-col gap-6">
        <div className="overflow-hidden rounded-lg border-2 border-border">
          <p className="border-b-2 border-border bg-bg-subtle px-5 py-3 text-base font-semibold text-text-muted">
            Así se va a ver la tarjeta, dentro de la sección que la contiene
          </p>
          <div className="flex justify-center bg-bg-subtle p-8">
            {imagenAMostrar ? (
              <div className="w-full max-w-[16rem]">
                <SolutionCard
                  src={imagenAMostrar}
                  alt={nombre || "Nombre"}
                  title={nombre || "Nombre de la categoría"}
                  text={resumen || "El resumen aparece acá."}
                  href="#"
                  ctaLabel={`Ver ${nombre || "esta categoría"}`}
                  unoptimized={Boolean(previewImagen)}
                />
              </div>
            ) : (
              <p className="py-16 text-lg text-text-muted">Elegí una foto arriba para ver la vista previa.</p>
            )}
          </div>
        </div>

        {tipo === "hoja" ? (
          <div className="overflow-hidden rounded-lg border-2 border-border">
            <p className="border-b-2 border-border bg-bg-subtle px-5 py-3 text-base font-semibold text-text-muted">
              Así se va a ver la ficha de marca, dentro de la página
            </p>
            <div className="bg-bg-subtle p-4">
              {imagenAMostrar ? (
                <CategoriaDetalle
                  data={{
                    title: tituloPagina || nombre || "Título",
                    lead: lead || "",
                    descripcion: descripcion || "La descripción aparece acá.",
                    marca: marca || "Marca",
                    image: imagenAMostrar,
                    catalogoUrl: catalogoUrl || "#",
                  }}
                  unoptimized={Boolean(previewImagen)}
                />
              ) : (
                <p className="py-16 text-center text-lg text-text-muted">
                  Elegí una foto arriba para ver la vista previa.
                </p>
              )}
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
