"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Container } from "@/components/layout/Container";
import type { NavItem } from "@/lib/types";
import { Logo } from "./Logo";
import { DesktopNav } from "./DesktopNav";
import { MobileNav } from "./MobileNav";

/** Ícono hamburguesa / cierre según estado. */
function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      {open ? (
        <path
          d="M5 5l12 12M17 5 5 17"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      ) : (
        <path
          d="M3 6h16M3 11h16M3 16h16"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}

/**
 * Header institucional sticky: logo a la izquierda, navegación y CTA a la
 * derecha. Orquesta el estado del menú mobile; los submenús de escritorio
 * son CSS puro (ver DesktopNav).
 *
 * Arranca transparente sobre la foto del Hero/PageHeader de cualquier
 * página (todas empiezan con una franja de foto) y pasa a sólido al bajar.
 * El estado "sólido" usa el mismo tinte navy del resto del sitio, no
 * blanco. El menú mobile no fuerza este estado por sí solo — usa el mismo
 * fondo opaco propio (ver MobileNav) para leerse bien aunque la barra siga
 * transparente arriba de todo.
 *
 * El tamaño del header y del logo es siempre el mismo (no achica al
 * scrollear): solo transicionan colores (fondo, borde, logo, texto).
 */
export function Header({ navegacion }: { navegacion: NavItem[] }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  // Cerrar el menú mobile al cambiar de ruta.
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  // Bloquear scroll del body con el menú mobile abierto.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Al cambiar de ruta, volver a medir el scroll (algunas navegaciones
  // mantienen la posición previa por una fracción de segundo).
  //
  // Zona muerta entre 20px y 80px (en vez de un único umbral) para que el
  // estado no parpadee si el scroll queda oscilando justo en el límite.
  useEffect(() => {
    const onScroll = () => {
      setScrolled((prev) => {
        if (window.scrollY > 80) return true;
        if (window.scrollY < 20) return false;
        return prev;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  // El estilo de la barra (transparente/blanco vs. sólido/navy) sigue el
  // scroll real, no si el menú mobile está abierto.
  const transparent = !scrolled;

  // El logo sí es un caso aparte: con el menú mobile abierto siempre se
  // muestra con sus colores originales (nunca la versión blanca), esté o
  // no scrolleado — así se lee mejor pegado al panel del menú.
  const logoInvert = transparent && !mobileOpen;

  return (
    <header
      style={{ overflowAnchor: "none" }}
      className={`sticky top-0 z-50 border-b transition-colors duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        transparent
          ? "border-transparent bg-transparent"
          : "border-border bg-primary-50/95 backdrop-blur"
      }`}
    >
      <Container className="flex h-16 items-center justify-between gap-4 md:h-24">
        <Logo imgClassName="h-12 w-auto md:h-20" invert={logoInvert} />

        <div className="flex items-center gap-2">
          <DesktopNav navegacion={navegacion} invert={transparent} />
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
            className={`grid h-10 w-10 place-items-center rounded-sm transition-colors duration-[900ms] lg:hidden ${
              transparent
                ? "text-white hover:bg-white/10"
                : "text-text hover:bg-bg-subtle"
            }`}
          >
            <MenuIcon open={mobileOpen} />
          </button>
        </div>
      </Container>

      <MobileNav
        navegacion={navegacion}
        open={mobileOpen}
        onNavigate={() => setMobileOpen(false)}
      />
    </header>
  );
}
