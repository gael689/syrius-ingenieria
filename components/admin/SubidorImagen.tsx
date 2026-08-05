"use client";

import { useRef, useState, type DragEvent } from "react";
import { urlDeImagen } from "@/lib/cms/storage";

type SubidorImagenProps = {
  name: string;
  label: string;
  ayuda?: string;
  /**
   * Ruta ya guardada en la base (modo edición), ej. "destacados/abc.jpg" o
   * "/images/...". Se muestra hasta que elijan un archivo nuevo, y viaja en
   * un input oculto: si no se elige un archivo nuevo, el Server Action sabe
   * que tiene que conservar esta misma imagen.
   */
  rutaActual?: string | null;
  onCambio?: (archivo: File | null) => void;
};

/**
 * Selector de imagen del panel. NO sube nada a Storage al elegir el
 * archivo — solo genera una vista previa local con `URL.createObjectURL`
 * (cero red). El archivo real viaja dentro del `<form>` (input type="file")
 * y el Server Action lo sube recién al guardar. Ver plan 7.1: así nunca
 * queda un archivo huérfano si cancelan.
 */
export function SubidorImagen({
  name,
  label,
  ayuda,
  rutaActual,
  onCambio,
}: SubidorImagenProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [previewLocal, setPreviewLocal] = useState<string | null>(null);
  const [arrastrando, setArrastrando] = useState(false);
  const [nombreArchivo, setNombreArchivo] = useState<string | null>(null);

  function elegirArchivo(archivo: File | undefined | null) {
    if (!archivo) return;
    if (previewLocal) URL.revokeObjectURL(previewLocal);
    setPreviewLocal(URL.createObjectURL(archivo));
    setNombreArchivo(archivo.name);
    onCambio?.(archivo);
  }

  function alSoltarArchivo(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setArrastrando(false);
    const archivo = e.dataTransfer.files?.[0];
    if (archivo && inputRef.current) {
      const lista = new DataTransfer();
      lista.items.add(archivo);
      inputRef.current.files = lista.files;
      elegirArchivo(archivo);
    }
  }

  const urlAMostrar = previewLocal ?? (rutaActual ? urlDeImagen(rutaActual) : undefined);

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={name} className="text-lg font-semibold text-text">
        {label}
      </label>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setArrastrando(true);
        }}
        onDragLeave={() => setArrastrando(false)}
        onDrop={alSoltarArchivo}
        className={`flex flex-col items-center gap-4 rounded-md border-2 border-dashed p-6 text-center transition-colors ${
          arrastrando ? "border-primary bg-primary-50" : "border-border bg-surface"
        }`}
      >
        {urlAMostrar ? (
          // eslint-disable-next-line @next/next/no-img-element -- vista previa local (blob:) o de Storage; no pasa por el optimizador de next/image.
          <img
            src={urlAMostrar}
            alt="Vista previa"
            className="max-h-40 w-auto rounded-md border border-border bg-white object-contain p-2"
          />
        ) : (
          <p className="text-base text-text-muted">Sin imagen todavía</p>
        )}

        {rutaActual ? <input type="hidden" name={`${name}_actual`} value={rutaActual} /> : null}
        <input
          ref={inputRef}
          id={name}
          name={name}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/svg+xml"
          onChange={(e) => elegirArchivo(e.target.files?.[0])}
          className="hidden"
        />
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="min-h-12 rounded-md border-2 border-primary px-5 text-lg font-semibold text-primary hover:bg-primary-50"
        >
          {urlAMostrar ? "Elegir otra imagen" : "Elegir imagen"}
        </button>
        <p className="text-base text-text-muted">
          {nombreArchivo ?? "Arrastrá una imagen acá o hacé clic para elegirla. JPG, PNG, WEBP o SVG, hasta 5 MB."}
        </p>
      </div>

      {ayuda ? <p className="text-base text-text-muted">{ayuda}</p> : null}
    </div>
  );
}
