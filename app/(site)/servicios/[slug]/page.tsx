import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/PageHeader";
import { ServicioSeccion } from "@/components/servicios/ServicioSeccion";
import { ServicioApoyo } from "@/components/servicios/ServicioApoyo";
import { BotonesConsulta } from "@/components/common/BotonesConsulta";
import { CTABand } from "@/components/common/CTABand";
import { FAQ } from "@/components/common/FAQ";
import { JsonLd } from "@/components/seo/JsonLd";
import { getPaginasServicio } from "@/lib/cms/paginas-servicio";
import { linkCotizacion } from "@/lib/contacto";
import { metadataPagina } from "@/lib/seo/metadata";
import { schemaBreadcrumb, schemaFaq, schemaServicio } from "@/lib/seo/schemas";

const IMAGEN_POR_DEFECTO = "/images/servicios/servicios.jpg";

type Props = { params: Promise<{ slug: string }> };

async function getPagina(slug: string) {
  return (await getPaginasServicio()).find((p) => p.slug === slug);
}

export async function generateStaticParams() {
  return (await getPaginasServicio()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const pagina = await getPagina((await params).slug);
  if (!pagina) return {};
  return metadataPagina({
    titulo: pagina.detalle?.tituloSeo ?? pagina.titulo,
    descripcion: pagina.detalle?.descripcionSeo ?? pagina.texto,
    ruta: `/servicios/${pagina.slug}`,
    imagen: pagina.detalle?.imagen ?? IMAGEN_POR_DEFECTO,
  });
}

export default async function ServicioPage({ params }: Props) {
  const pagina = await getPagina((await params).slug);
  if (!pagina) notFound();
  const { slug, titulo, texto, bullets, detalle } = pagina;

  return (
    <>
      <JsonLd schema={schemaServicio(pagina)} />
      <JsonLd
        schema={schemaBreadcrumb([
          { nombre: "Inicio", ruta: "/" },
          { nombre: "Servicios", ruta: "/servicios" },
          { nombre: titulo, ruta: `/servicios/${slug}` },
        ])}
      />
      {detalle ? <JsonLd schema={schemaFaq(detalle.preguntas)} /> : null}

      <PageHeader
        title={detalle?.tituloPagina ?? titulo}
        lead={detalle?.lead}
        image={detalle?.imagen ?? IMAGEN_POR_DEFECTO}
        imageAlt={detalle?.imagenAlt ?? ""}
      />

      <ServicioSeccion
        id="servicio"
        data={{ title: "Qué hacemos", textoObligatorio: texto, bullets, fotos: detalle?.fotos }}
        acciones={<BotonesConsulta tema={detalle?.tituloPagina ?? titulo} className="sm:justify-center" />}
      />

      {detalle ? (
        <>
          <ServicioApoyo detalle={detalle} />
          <FAQ preguntas={detalle.preguntas} titulo="Antes de consultarnos" />
        </>
      ) : null}

      <CTABand
        title="Contanos qué necesitás"
        text="Escribinos con los datos que tengas y te asesoramos sin compromiso."
        buttonLabel="Pedir cotización"
        buttonHref={linkCotizacion(detalle?.tituloPagina ?? titulo)}
      />
    </>
  );
}
