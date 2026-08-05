import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EncabezadoPantalla } from "@/components/admin/EncabezadoPantalla";
import { ClienteFormulario } from "@/components/admin/clientes/ClienteFormulario";
import { getClientePorId } from "@/lib/cms/clientes";
import { actualizarCliente } from "@/lib/cms/mutations/clientes";

export const metadata: Metadata = { title: "Editar empresa" };

export default async function EditarClientePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const cliente = await getClientePorId(id);

  if (!cliente) notFound();

  return (
    <div>
      <EncabezadoPantalla
        titulo={`Editar "${cliente.nombre}"`}
        explicacion="Los cambios se ven en la página Empresa apenas los guardás."
        verEnElSitioHref="/empresa"
      />
      <ClienteFormulario cliente={cliente} accion={actualizarCliente.bind(null, id)} />
    </div>
  );
}
