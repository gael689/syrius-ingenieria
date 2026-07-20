"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Container } from "@/components/layout/Container";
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
 * página (todas empiezan con una franja de foto) y pasa a sólido al bajar
 * o al abrir el menú mobile. El estado "sólido" usa el mismo tinte navy
 * del resto del sitio, no blanco.
 */
export function Header() {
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
  // cambio de alto del header (sticky, shrinkea al pasar a "scrolled") no
  // dispare scroll anchoring del navegador: al achicarse el header, el
  // contenido de abajo sube unos px y el browser compensa moviendo el
  // scroll, lo que con un único umbral cruza el límite en sentido contrario
  // y hace que el estado parpadee sin parar. Con dos umbrales separados esa
  // compensación automática ya no alcanza a cruzar el límite opuesto.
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

  const transparent = !scrolled && !mobileOpen;

  return (
    <header
      style={{ overflowAnchor: "none" }}
      className={`sticky top-0 z-50 border-b transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        transparent
          ? "border-transparent bg-transparent"
          : "border-border bg-primary-50/95 backdrop-blur"
      }`}
    >
      <Container
        className={`flex items-center justify-between gap-4 transition-[height] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          transparent ? "h-16 md:h-24" : "h-14 md:h-16"
        }`}
      >
        <Logo
          imgClassName={`w-auto ${transparent ? "h-8 md:h-20" : "h-7 md:h-11"}`}
          invert={transparent}
        />

        <div className="flex items-center gap-2">
          <DesktopNav invert={transparent} />
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? "Cerrar menú" : "Abrir menú"}
            className={`grid h-10 w-10 place-items-center rounded-sm transition-colors duration-300 lg:hidden ${
              transparent
                ? "text-white hover:bg-white/10"
                : "text-text hover:bg-bg-subtle"
            }`}
          >
            <MenuIcon open={mobileOpen} />
          </button>
        </div>
      </Container>

      <MobileNav open={mobileOpen} onNavigate={() => setMobileOpen(false)} />
    </header>
  );
}
