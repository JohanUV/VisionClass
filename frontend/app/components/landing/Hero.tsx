import Link from "next/link";
import { ArrowRight, ListChecks, ShieldCheck, UserCheck } from "lucide-react";
import { hero, heroVisual } from "./content";

const phases = ["Frontal", "Ojos izquierda", "Ojos derecha", "Regreso frontal"];

function ProductMockup() {
  return (
    <div
      className="relative mx-auto mb-14 w-full max-w-[600px]"
      role="img"
      aria-label="Vista de la plataforma: calibración ocular local en el navegador, con la revisión humana como paso posterior"
    >
      <div aria-hidden="true" className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient-to-br from-indigo-200/60 via-white to-cyan-100/70 blur-2xl" />

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_30px_90px_rgba(30,27,75,0.22)]">
        <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-50 px-4 py-2.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
          <span className="ml-3 flex-1 truncate rounded-md bg-white px-3 py-1 text-[0.7rem] text-slate-500 ring-1 ring-slate-200">
            atendynex · curso · calibración
          </span>
        </div>

        <div className="relative bg-[#141631] px-5 pb-5 pt-5 text-white sm:px-7" aria-hidden="true">
          <div className="flex items-start justify-between">
            <div>
              <span className="text-[0.6rem] font-bold uppercase tracking-[0.2em] text-indigo-300">Paso previo al curso</span>
              <p className="mt-1 text-base font-semibold sm:text-lg">Calibración ocular local</p>
            </div>
            <div className="text-right">
              <span className="text-[0.65rem] text-slate-400">Progreso</span>
              <p className="text-base font-bold text-indigo-300">75%</p>
            </div>
          </div>
          <div className="mt-3 h-1 rounded-full bg-white/10">
            <div className="h-1 w-3/4 rounded-full bg-indigo-400" />
          </div>

          <p className="mt-6 text-center text-xs text-indigo-200 sm:text-sm">Paso 3 de 4 · Mueve solo los ojos hacia el punto</p>
          <div className="relative mx-auto my-6 flex h-28 items-center justify-end pr-6 sm:h-32">
            <span className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/5" />
            <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-indigo-500/15 ring-1 ring-indigo-400/30">
              <span className="h-5 w-5 rounded-full border-[3px] border-white bg-indigo-500 shadow-[0_0_24px_rgba(129,140,248,0.9)] motion-safe:animate-pulse" />
            </span>
          </div>
          <p className="text-center text-[0.7rem] text-slate-300">Ojos derecha: 14/20 muestras válidas</p>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {phases.map((phase, index) => (
              <span
                key={phase}
                className={`rounded-full px-2.5 py-1 text-[0.62rem] font-medium ring-1 ${
                  index < 2
                    ? "bg-emerald-400/10 text-emerald-300 ring-emerald-400/30"
                    : index === 2
                      ? "bg-indigo-400/15 text-indigo-200 ring-indigo-400/50"
                      : "text-slate-400 ring-white/10"
                }`}
              >
                {index < 2 ? "✓ " : `${index + 1} `}
                {phase}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute -left-8 top-[47%] hidden items-center gap-2.5 rounded-2xl border border-slate-200 bg-white px-3.5 py-3 shadow-xl sm:flex">
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
          <ShieldCheck className="h-5 w-5" aria-hidden="true" />
        </span>
        <span className="text-xs leading-tight">
          <strong className="block text-aten-text">Procesado en tu navegador</strong>
          <span className="text-aten-text-muted">La imagen no se envía</span>
        </span>
      </div>
      <div className="absolute -bottom-14 -right-4 hidden items-center gap-2.5 rounded-2xl border border-slate-200 bg-white px-3.5 py-3 shadow-xl sm:flex">
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-aten-primary">
          <UserCheck className="h-5 w-5" aria-hidden="true" />
        </span>
        <span className="text-xs leading-tight">
          <strong className="block text-aten-text">{heroVisual.reviewTitle}</strong>
          <span className="text-aten-text-muted">{heroVisual.reviewSubtitle}</span>
        </span>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative isolate overflow-hidden border-b border-aten-border bg-white"
    >
      <div
        aria-hidden="true"
        className="absolute -left-48 top-8 -z-10 h-[30rem] w-[30rem] rounded-full bg-indigo-100/70 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -right-48 bottom-0 -z-10 h-[28rem] w-[28rem] rounded-full bg-cyan-100/60 blur-3xl"
      />

      <div className="mx-auto grid min-h-[calc(100dvh-4rem)] max-w-7xl items-center gap-12 px-5 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.03fr_0.97fr] lg:gap-10 lg:px-8 lg:py-24">
        <div className="max-w-3xl">
          <span className="inline-flex rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-2 text-xs font-bold tracking-[0.08em] text-aten-primary sm:text-sm">
            {hero.eyebrow}
          </span>
          <h1 className="mt-7 max-w-3xl text-3xl font-bold leading-[1.1] tracking-[-0.035em] text-aten-text sm:text-4xl lg:text-[2.9rem]">
            {hero.title}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-aten-text-muted sm:text-lg sm:leading-8">
            {hero.subtitle}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href={hero.primaryHref}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-aten-primary px-5 py-3.5 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(79,70,229,0.24)] transition-colors hover:bg-aten-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aten-primary"
            >
              {hero.primaryCta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={hero.secondaryHref}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-aten-border bg-white px-5 py-3.5 text-sm font-semibold text-aten-text shadow-sm transition-colors hover:border-indigo-200 hover:bg-indigo-50/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aten-primary"
            >
              <ListChecks className="h-4 w-4 text-aten-primary" aria-hidden="true" />
              {hero.secondaryCta}
            </a>
          </div>

          <dl className="mt-9 grid gap-3 sm:grid-cols-3">
            {hero.facts.map((fact) => (
              <div key={fact.title} className="rounded-xl border border-aten-border bg-white/80 p-4 shadow-sm">
                <dt className="text-[0.7rem] font-bold uppercase tracking-[0.14em] text-aten-primary">{fact.title}</dt>
                <dd className="mt-1.5 text-sm leading-5 text-aten-text">{fact.text}</dd>
              </div>
            ))}
          </dl>

          <Link
            href={hero.tertiaryHref}
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-aten-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-aten-primary"
          >
            {hero.tertiaryCta}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <ProductMockup />
      </div>
    </section>
  );
}
