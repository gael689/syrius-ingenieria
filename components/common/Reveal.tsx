"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  id?: string;
  /**
   * "scroll" (por defecto): anima una sola vez, al entrar en el viewport —
   * para todo lo que va más abajo en la página, así el efecto se ve justo
   * cuando el usuario llega a leerlo, no antes. "mount": anima apenas se
   * monta, sin esperar scroll — solo para lo que ya es visible sin
   * scrollear al cargar (ej. un Hero).
   */
  mode?: "scroll" | "mount";
  /** "Pop" de escala en vez de slide vertical (para tarjetas/cifras). */
  pop?: boolean;
};

/**
 * Fade + slide (o "pop" de escala) con framer-motion. Anima siempre, en
 * todos los dispositivos, sin importar "reducir movimiento" del sistema
 * (`MotionConfig reducedMotion="never"` en el layout raíz vía
 * `MotionProvider` — decisión explícita del cliente).
 */
export function Reveal({
  children,
  className = "",
  delayMs = 0,
  id,
  mode = "scroll",
  pop = false,
}: RevealProps) {
  const distance = mode === "mount" ? 48 : 32;

  const variants: Variants = {
    hidden: pop ? { opacity: 0, scale: 0.9 } : { opacity: 0, y: distance },
    show: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: mode === "mount" ? 0.9 : 0.7,
        ease: [0.22, 1, 0.36, 1],
        delay: delayMs / 1000,
      },
    },
  };

  if (mode === "mount") {
    return (
      <motion.div
        id={id}
        initial="hidden"
        animate="show"
        variants={variants}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      id={id}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      variants={variants}
      className={className}
    >
      {children}
    </motion.div>
  );
}
