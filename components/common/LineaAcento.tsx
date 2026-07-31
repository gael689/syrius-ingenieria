"use client";

import { motion } from "framer-motion";

const SUAVE = [0.22, 1, 0.36, 1] as const;

type LineaAcentoProps = {
  /** Ancho final en px. */
  ancho?: number;
  /** Grosor en px. */
  grosor?: number;
  delayMs?: number;
  className?: string;
};

/**
 * Filete de acento que se dibuja solo al entrar en pantalla, de izquierda a
 * derecha. Es la contraparte "en movimiento" de `Reveal` (que hace fade +
 * slide del contenido): acá lo que anima es la línea, no el bloque.
 */
export function LineaAcento({
  ancho = 56,
  grosor = 4,
  delayMs = 0,
  className = "",
}: LineaAcentoProps) {
  return (
    <motion.span
      aria-hidden="true"
      initial={{ width: 0 }}
      whileInView={{ width: ancho }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.85, ease: SUAVE, delay: delayMs / 1000 }}
      style={{ height: grosor }}
      className={`block rounded-full bg-gradient-to-r from-primary to-slate-500 ${className}`}
    />
  );
}

/**
 * Igual que `LineaAcento` pero vertical: se dibuja de arriba hacia abajo.
 * Se usa como eje de la lista de valores. El color va por `className` para
 * poder pasarle un degradé que se apague al final.
 */
export function LineaAcentoVertical({
  delayMs = 0,
  className = "",
}: {
  delayMs?: number;
  className?: string;
}) {
  return (
    <motion.span
      aria-hidden="true"
      initial={{ scaleY: 0 }}
      whileInView={{ scaleY: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 1.2, ease: SUAVE, delay: delayMs / 1000 }}
      className={`block origin-top ${className}`}
    />
  );
}
