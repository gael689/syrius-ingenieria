"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

/**
 * `MotionConfig reducedMotion="never"`: las animaciones se ven siempre,
 * en todos los dispositivos, sin importar la preferencia de accesibilidad
 * "reducir movimiento" del sistema — decisión explícita del cliente, para
 * mantener consistencia visual por encima de esa preferencia puntual.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="never">{children}</MotionConfig>;
}
