"use client";

import { useActionState, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Campo, claseInput, claseTextarea } from "@/components/admin/Campo";
import { BotonAdmin } from "@/components/admin/BotonAdmin";
import { LinkedInPostEmbed } from "@/components/home/LinkedInPostEmbed";
import { normalizarLinkedIn } from "@/lib/linkedin";
import type { LinkedInPost, ResultadoAccion } from "@/lib/cms/types";

type LinkedInFormularioProps = {
  post?: LinkedInPost;
  accion: (prevState: ResultadoAccion | null, formData: FormData) => Promise<ResultadoAccion>;
};

const estadoInicial: ResultadoAccion | null = null;

export function LinkedInFormulario({ post, accion }: LinkedInFormularioProps) {
  const router = useRouter();
  const [link, setLink] = useState(post?.url_post ?? "");
  const [titulo, setTitulo] = useState(post?.titulo ?? "");
  const [estado, ejecutarAccion, enviando] = useActionState(accion, estadoInicial);

  const normalizado = useMemo(() => normalizarLinkedIn(link), [link]);

  return (
    <div className="flex flex-col gap-10">
      <div className="max-w-[45rem] rounded-md border-2 border-primary bg-primary-50 px-5 py-4">
        <p className="text-lg font-semibold text-primary">¿Cómo consigo el link?</p>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-base text-text-muted">
          <li>Abrí la publicación en LinkedIn.</li>
          <li>
            Debajo del posteo, tocá el botón <strong>Enviar</strong> (el ícono de avión de papel).
          </li>
          <li>
            Elegí <strong>Insertar esta publicación</strong>.
          </li>
          <li>LinkedIn te muestra un código de un par de líneas — copialo entero.</li>
          <li>Pegalo tal cual en el campo de acá abajo.</li>
        </ol>
        <p className="mt-3 text-base text-text-muted">
          También funciona pegar directamente la URL de la publicación (la que copiás con el botón{" "}
          <strong>Compartir</strong>), pero "Insertar" es la que más garantiza que se pueda mostrar.
          De cualquier forma, antes de guardar vas a ver acá abajo la publicación real: si se ve, funciona.
        </p>
      </div>

      <form action={ejecutarAccion} className="flex max-w-[45rem] flex-col gap-6">
        <Campo
          label="Link de la publicación"
          htmlFor="link"
          ayuda={
            'Lo más seguro: en LinkedIn, abrí la publicación → botón "Enviar" → "Insertar esta publicación" → copiá ese código y pegalo acá. También funciona pegar directamente la URL de la publicación.'
          }
          error={estado && !estado.ok && estado.campo === "link" ? estado.error : undefined}
        >
          <textarea
            id="link"
            name="link"
            required
            rows={3}
            value={link}
            onChange={(e) => setLink(e.target.value)}
            className={claseTextarea}
            placeholder="https://www.linkedin.com/posts/syrius-ingenieria-srl_..."
          />
        </Campo>

        <Campo
          label="Título (opcional)"
          htmlFor="titulo"
          ayuda='Solo se usa como texto alternativo para accesibilidad, no se ve en la página. Si lo dejás vacío, usamos "Publicación de LinkedIn de SYRIUS Ingeniería SRL".'
        >
          <input
            id="titulo"
            name="titulo"
            type="text"
            value={titulo}
            onChange={(e) => setTitulo(e.target.value)}
            className={claseInput}
          />
        </Campo>

        <div className="flex gap-3 pt-2">
          <BotonAdmin type="submit" disabled={enviando}>
            {enviando ? "Guardando…" : "Guardar"}
          </BotonAdmin>
          <BotonAdmin
            type="button"
            variant="ghost"
            onClick={() => router.push("/admin/linkedin")}
            disabled={enviando}
          >
            Cancelar
          </BotonAdmin>
        </div>
      </form>

      <div className="overflow-hidden rounded-lg border-2 border-border">
        <p className="border-b-2 border-border bg-bg-subtle px-5 py-3 text-base font-semibold text-text-muted">
          Vista previa: si se ve la publicación acá abajo, el link funciona.
        </p>
        <div className="flex justify-center bg-bg-subtle p-6">
          {link.trim() === "" ? (
            <p className="py-16 text-lg text-text-muted">Pegá un link arriba para ver la vista previa.</p>
          ) : normalizado.ok ? (
            <LinkedInPostEmbed embedUrl={normalizado.embedUrl} titulo={titulo || "Vista previa"} />
          ) : (
            <p className="max-w-md py-16 text-center text-lg text-error">{normalizado.error}</p>
          )}
        </div>
      </div>
    </div>
  );
}
