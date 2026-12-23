import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/PageHeader";
import { CategoriaGrid } from "@/components/products/CategoriaGrid";
import { CategoriaDetalle } from "@/components/products/CategoriaDetalle";
import { CTABand } from "@/components/common/CTABand";
import { Reveal } from "@/components/common/Reveal";
import { conMarcaEmerson } from "@/lib/textEmphasis";
import {
  getPorRuta,
  getHijos,
  getCtaEfectivo,
  getRutasPublicadas,
  getMigas,
} from "@/lib/cms/categorias";
import { createStaticClient } from "@/lib/supabase/static";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  schemaBreadcrumb,
  schemaCategoriaProducto,
  schemaFaq,
  schemaListaCategorias,
} from "@/lib/seo/schemas";
import { fichasProductos, titulosSeoRamas } from "@/content/fichas-productos";
import { FichaAmpliada } from "@/components/products/FichaAmpliada";
import { BotonesConsulta } from "@/components/common/BotonesConsulta";
import { FAQ } from "@/components/common/FAQ";
import { linkCotizacion } from "@/lib/contacto";
import { metadataPagina } from "@/lib/seo/metadata";
import { urlDeImagen } from "@/lib/cms/storage";
import type { CategoriaCard, Categoria } from "@/lib/cms/types";

/**
 * Overview de /productos (sin categoría): no es parte del árbol de
 * categorías, así que no vive en la base — nunca tuvo pantalla propia en el
 * panel (docs/plan-panel-admin.md, punto "Qué falta").
 */
const OVERVIEW = {
  title: "Productos EMERSON",
  lead: "Trabajamos con las principales marcas de EMERSON Automation Solutions para ofrecer soluciones de elementos finales de control e instrumentación de medición a la industria.",
};

type Props = {
  params: Promise<{ slug?: string[] }>;
};

function comoTarjeta(c: Categoria): CategoriaCard {
  return {
    titulo: c.nombre,
    texto: c.resumen ?? "",
    href: `/productos/${c.ruta}`,
    image: c.imagen ?? "",
  };
}

/**
 * Las tarjetas de las 2 ramas de primer nivel en la portada /productos usan,
 * para "Elementos finales de control", una foto distinta de la que esa
 * categoría usa como portada propia (`categoria.imagen`, un solo campo en la
 * base). Así era en `content/productos.ts` — se mantiene igual acá para no
 * cambiar ninguna foto publicada.
 */
const IMAGEN_TARJETA_OVERVIEW: Record<string, string> = {
  "elementos-finales-de-control": "/images/productos/elementos-finales-control.jpg",
};

function comoTarjetaOverview(c: Categoria): CategoriaCard {
  return { ...comoTarjeta(c), image: IMAGEN_TARJETA_OVERVIEW[c.ruta] ?? c.imagen ?? "" };
}

export async function generateStaticParams() {
  const rutas = await getRutasPublicadas(createStaticClient());
  return [{ slug: [] }, ...rutas.map((ruta) => ({ slug: ruta.split("/") }))];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  if (!slug || slug.length === 0) {
    const descripcion =
      "Catálogo de productos EMERSON Automation Solutions: elementos finales de control e instrumentos de medición para la industria.";
    return metadataPagina({
      titulo: "Productos EMERSON: válvulas e instrumentación",
      descripcion,
      ruta: "/productos",
      imagen: "/images/productos/productos.jpg",
    });
  }

  const categoria = await getPorRuta(slug.join("/"), createStaticClient());
  if (!categoria) return {};

  return metadataPagina({
    titulo:
      categoria.seo_title ??
      fichasProductos[categoria.ruta]?.tituloSeo ??
      titulosSeoRamas[categoria.ruta] ??
      categoria.titulo_pagina,
    descripcion: categoria.seo_desc ?? categoria.lead ?? undefined,
    ruta: `/productos/${categoria.ruta}`,
    imagen: categoria.imagen ? urlDeImagen(categoria.imagen) : undefined,
  });
}

export default async function ProductosPage({ params }: Props) {
  const { slug } = await params;
  const supabase = createStaticClient();

  if (!slug || slug.length === 0) {
    const ramas = await getHijos(null, supabase);

    return (
      <>
        <JsonLd
          schema={schemaBreadcrumb([
            { nombre: "Inicio", ruta: "/" },
            { nombre: "Productos", ruta: "/productos" },
          ])}
        />
        <JsonLd schema={schemaListaCategorias(OVERVIEW.title, ramas)} />

        <PageHeader
          title={OVERVIEW.title}
          lead={OVERVIEW.lead}
          image="/images/productos/productos.jpg"
          imageAlt="Catálogo de productos EMERSON Automation Solutions"
        />

        <CategoriaGrid categorias={ramas.map(comoTarjetaOverview)} />

        <Reveal>
          <CTABand
            title="¿No encontrás lo que necesitás?"
            text={conMarcaEmerson(
              "Contanos tu aplicación y te ayudamos a encontrar el producto EMERSON Automation Solutions adecuado.",
              true
            )}
            buttonLabel="Contactanos"
            buttonHref="/contacto"
          />
        </Reveal>
      </>
    );
  }

  const categoria = await getPorRuta(slug.join("/"), supabase);
  if (!categoria) notFound();

  const cta = await getCtaEfectivo(categoria, supabase);
  const migas = await getMigas(categoria, supabase);

  if (categoria.tipo === "rama") {
    const hijos = await getHijos(categoria.id, supabase);

    return (
      <>
        <JsonLd schema={schemaBreadcrumb(migas)} />
        <JsonLd schema={schemaListaCategorias(categoria.titulo_pagina, hijos)} />

        <PageHeader
          title={categoria.titulo_pagina}
          lead={categoria.lead ?? undefined}
          image={categoria.imagen ?? undefined}
          imageAlt={categoria.imagen_alt ?? ""}
        />

        <CategoriaGrid
          categorias={hijos.map(comoTarjeta)}
          columns={categoria.columnas === 2 ? 2 : 3}
        />

        <Reveal>
          <CTABand
            title={cta.titulo}
            text={cta.texto}
            buttonLabel="Contactanos"
            buttonHref="/contacto"
          />
        </Reveal>
      </>
    );
  }

  const ficha = fichasProductos[categoria.ruta];

  return (
    <>
      <JsonLd schema={schemaBreadcrumb(migas)} />
      <JsonLd schema={schemaCategoriaProducto(categoria)} />
      {ficha ? <JsonLd schema={schemaFaq(ficha.preguntas)} /> : null}

      <PageHeader
        title={categoria.titulo_pagina}
        lead={categoria.lead ?? undefined}
        image={categoria.imagen ?? undefined}
        imageAlt={categoria.imagen_alt ?? ""}
      />

      <CategoriaDetalle
        data={{
          title: categoria.titulo_pagina,
          lead: categoria.lead ?? "",
          descripcion: categoria.descripcion ?? "",
          marca: categoria.marca ?? "",
          image: categoria.imagen ?? "",
          catalogoUrl: categoria.catalogo_url ?? "",
        }}
        acciones={<BotonesConsulta tema={categoria.titulo_pagina} />}
      />

      {ficha ? (
        <>
          <FichaAmpliada ficha={ficha} />
          <FAQ preguntas={ficha.preguntas} titulo={`Sobre ${categoria.titulo_pagina}`} />
        </>
      ) : null}

      <Reveal>
        <CTABand
          title={cta.titulo}
          text={cta.texto}
          buttonLabel="Pedir cotización"
          buttonHref={linkCotizacion(categoria.titulo_pagina)}
        />
      </Reveal>
    </>
  );
}
