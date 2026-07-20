import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/common/Reveal";
import { statsEmpresa } from "@/content/empresa-pagina";
import { conMarcaEmerson } from "@/lib/textEmphasis";

/**
 * Cifras institucionales en formato banner compacto — valor grande, punto
 * conector y label debajo, horizontal en desktop y vertical en mobile.
 * Mismo navy que el Footer (`bg-primary-900`), para que la franja se sienta
 * parte del mismo lenguaje oscuro del sitio. Sin `mode="mount"`: esta
 * sección va más abajo en la página, así que anima recién cuando el
 * usuario llega scrolleando (si animara al montar, ya habría terminado
 * antes de que la vea).
 */
export function AboutStats() {
  return (
    <section className="bg-primary-900 py-10 md:py-14">
      <Container>
        {/* Desktop: horizontal */}
        <div className="hidden md:block">
          <div className="grid grid-cols-3">
            {statsEmpresa.map((s, i) => (
              <Reveal
                key={s.label}
                delayMs={i * 150}
                className="flex justify-center px-4"
              >
                <span className="text-h1 font-bold tracking-tight text-text-invert lg:text-display">
                  {s.valor}
                </span>
              </Reveal>
            ))}
          </div>

          <div className="relative my-5">
            <div className="absolute left-[16.66%] right-[16.66%] top-1/2 h-px -translate-y-1/2 bg-white/15" />
            <div className="grid grid-cols-3">
              {statsEmpresa.map((s, i) => (
                <Reveal
                  key={s.label}
                  delayMs={i * 150 + 100}
                  className="flex justify-center"
                >
                  <span className="relative z-10 h-3 w-3 rounded-full bg-white ring-8 ring-primary-900" />
                </Reveal>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3">
            {statsEmpresa.map((s, i) => (
              <Reveal
                key={s.label}
                delayMs={i * 150 + 150}
                className="px-6 text-center"
              >
                <p className="text-body text-slate-300">{conMarcaEmerson(s.label, true)}</p>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Mobile: vertical */}
        <div className="relative md:hidden">
          <div className="absolute bottom-0 left-0 top-0 w-px bg-white/15" />
          {statsEmpresa.map((s, i) => (
            <Reveal
              key={s.label}
              delayMs={i * 150}
              className="relative mb-6 pl-7 last:mb-0"
            >
              <span className="absolute left-0 top-2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-white ring-4 ring-primary-900" />
              <span className="block text-h1 font-bold tracking-tight text-text-invert">
                {s.valor}
              </span>
              <p className="mt-0.5 text-body text-slate-300">{conMarcaEmerson(s.label, true)}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
