import {
  Activity,
  ArrowDown,
  ArrowRight,
  Camera,
  Cloud,
  Cpu,
  Gauge,
  Laptop,
  Layers,
  Lock,
  RefreshCw,
  ScanFace,
  ShieldCheck,
  Timer,
  UserCheck,
  Waypoints,
  type LucideIcon,
} from "lucide-react";

type PipelineStep = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const PIPELINE: PipelineStep[] = [
  {
    icon: Camera,
    title: "Captura local",
    description: "La cámara se procesa en el navegador del estudiante, solo con consentimiento vigente.",
  },
  {
    icon: ScanFace,
    title: "Calidad y observabilidad",
    description: "Se verifica rostro, encuadre e iluminación; si la señal no alcanza, se marca como no observable.",
  },
  {
    icon: Timer,
    title: "Ventaneo temporal",
    description: "Las muestras se agrupan en ventanas de tiempo para analizar la señal de forma estable.",
  },
  {
    icon: Activity,
    title: "Características",
    description: "Se derivan rasgos normalizados de rostro, cabeza y ojos; no se guardan imágenes.",
  },
  {
    icon: Waypoints,
    title: "Modelo dinámico",
    description: "Un modelo temporal integra las ventanas y expresa la incertidumbre de cada inferencia.",
  },
  {
    icon: Gauge,
    title: "Indicador de estabilidad",
    description: "Resume la estabilidad de la evidencia observable para revisión humana. Está en evaluación.",
  },
];

const EDGE_PROFILES = [
  { name: "Bajo", detail: "Perfil seguro por defecto" },
  { name: "Equilibrado", detail: "Uso moderado de recursos" },
  { name: "Alto", detail: "Solo con recursos suficientes" },
];

const PRIVACY_POINTS = [
  {
    icon: Lock,
    title: "Sin imágenes ni video",
    description: "En el modo predeterminado no se transmiten ni almacenan imágenes o video.",
  },
  {
    icon: UserCheck,
    title: "Consentimiento revocable",
    description: "La captura solo inicia con consentimiento informado y puede pausarse o revocarse.",
  },
  {
    icon: Layers,
    title: "Minimización y roles",
    description: "Se sincronizan características y resúmenes; cada rol ve solo lo autorizado.",
  },
  {
    icon: ShieldCheck,
    title: "Revisión humana",
    description: "Las inferencias no son diagnósticos: se contrastan con anotaciones y resultados académicos.",
  },
];

function StepNumber({ value }: { value: number }) {
  return (
    <span className="absolute right-4 top-4 text-xs font-semibold tabular-nums text-slate-500" aria-hidden="true">
      {String(value).padStart(2, "0")}
    </span>
  );
}

export function ArchitectureSection() {
  return (
    <section
      id="como-funciona"
      aria-labelledby="como-funciona-titulo"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-white"
    >
      <div className="max-w-7xl mx-auto space-y-14">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-indigo-700">Arquitectura</p>
          <h2 id="como-funciona-titulo" className="mt-2 text-3xl sm:text-4xl font-semibold text-slate-900">
            Cómo funciona AtenDynex
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            El análisis ocurre en el dispositivo del estudiante. Cada etapa reduce la información a lo mínimo necesario
            antes de que algo salga del navegador.
          </p>
        </div>

        {/* Pipeline de procesamiento */}
        <div>
          <h3 className="mb-6 text-lg font-semibold text-slate-900">Flujo de procesamiento en el navegador</h3>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6 lg:gap-3">
            {PIPELINE.map((step, index) => {
              const isLast = index === PIPELINE.length - 1;
              return (
                <li key={step.title} className="relative flex flex-col">
                  <div
                    className={`relative h-full rounded-2xl border p-5 shadow-sm ${
                      isLast
                        ? "border-indigo-200 bg-indigo-50"
                        : "border-slate-200 bg-slate-50"
                    }`}
                  >
                    <StepNumber value={index + 1} />
                    <div
                      className={`mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${
                        isLast ? "bg-indigo-600 text-white" : "bg-white text-indigo-700 ring-1 ring-slate-200"
                      }`}
                    >
                      <step.icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <p className="font-semibold text-slate-900 leading-snug">{step.title}</p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.description}</p>
                  </div>
                  {!isLast && (
                    <>
                      <ArrowRight
                        className="absolute -right-3 top-1/2 z-10 hidden h-5 w-5 -translate-y-1/2 rounded-full bg-white text-indigo-400 lg:block"
                        aria-hidden="true"
                      />
                      <ArrowDown
                        className="mx-auto my-1 h-5 w-5 text-indigo-400 sm:hidden"
                        aria-hidden="true"
                      />
                    </>
                  )}
                </li>
              );
            })}
          </ol>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Adaptación edge */}
          <article className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-50 text-cyan-800 ring-1 ring-cyan-100">
                <Cpu className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900">Módulo de adaptación edge</h3>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              Ajusta el costo del procesamiento a la capacidad del equipo para no afectar la experiencia de estudio.
            </p>
            <ul className="mt-4 space-y-2 text-sm text-slate-700">
              <li className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-cyan-600" aria-hidden="true" />
                Monitorea el presupuesto del dispositivo: carga de CPU, memoria, latencia y energía.
              </li>
              <li className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-cyan-600" aria-hidden="true" />
                Elige un perfil de ejecución con histéresis: baja ante presión sostenida y sube solo tras más ventanas estables.
              </li>
              <li className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-cyan-600" aria-hidden="true" />
                Fallback seguro: ante un perfil desconocido o señal insuficiente vuelve al perfil más liviano.
              </li>
            </ul>

            <div className="mt-6 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-500">Perfiles de ejecución</p>
              <div className="grid grid-cols-3 gap-2">
                {EDGE_PROFILES.map((profile, index) => (
                  <div
                    key={profile.name}
                    className={`rounded-xl px-3 py-3 text-center ${
                      index === 0 ? "bg-cyan-700 text-white" : "bg-white text-slate-800 ring-1 ring-slate-200"
                    }`}
                  >
                    <p className="text-sm font-semibold">{profile.name}</p>
                    <p className={`mt-1 text-[11px] leading-tight ${index === 0 ? "text-cyan-50" : "text-slate-500"}`}>
                      {profile.detail}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-3 flex items-center justify-center gap-2 text-xs text-slate-600">
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                Cambios con tiempo mínimo de permanencia para evitar oscilaciones
              </div>
            </div>
          </article>

          {/* Despliegue edge-cloud */}
          <article className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700 ring-1 ring-indigo-100">
                <Cloud className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900">Despliegue edge‑cloud</h3>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              El trabajo pesado queda en el borde; el servidor recibe solo lo necesario para los paneles por rol.
            </p>

            <ol className="mt-6 flex flex-col items-stretch gap-2 md:flex-row md:items-center">
              <li className="flex-1 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <Laptop className="h-5 w-5 text-indigo-700" aria-hidden="true" />
                <p className="mt-2 text-sm font-semibold text-slate-900">Capa edge</p>
                <p className="mt-1 text-xs leading-snug text-slate-600">Navegador del estudiante: captura, calidad, características y modelo.</p>
              </li>
              <li aria-hidden="true" className="flex flex-col items-center px-1 text-[11px] font-medium text-slate-500">
                <ArrowRight className="hidden h-5 w-5 text-indigo-400 md:block" />
                <ArrowDown className="h-5 w-5 text-indigo-400 md:hidden" />
              </li>
              <li className="flex-1 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <RefreshCw className="h-5 w-5 text-indigo-700" aria-hidden="true" />
                <p className="mt-2 text-sm font-semibold text-slate-900">API de sincronización</p>
                <p className="mt-1 text-xs leading-snug text-slate-600">Recibe eventos con contrato versionado y autenticación.</p>
              </li>
              <li aria-hidden="true" className="flex flex-col items-center px-1">
                <ArrowRight className="hidden h-5 w-5 text-indigo-400 md:block" />
                <ArrowDown className="h-5 w-5 text-indigo-400 md:hidden" />
              </li>
              <li className="flex-1 rounded-2xl border border-indigo-200 bg-indigo-50 p-4">
                <Cloud className="h-5 w-5 text-indigo-700" aria-hidden="true" />
                <p className="mt-2 text-sm font-semibold text-slate-900">Servidor</p>
                <p className="mt-1 text-xs leading-snug text-slate-600">Datos agregados, cursos, evaluaciones y paneles por rol.</p>
              </li>
            </ol>

            <p className="mt-4 rounded-xl bg-slate-900 px-4 py-3 text-xs leading-relaxed text-slate-100">
              Viajan características y resúmenes por ventana, no imágenes ni video.
            </p>
          </article>
        </div>

        {/* Privacidad por diseño */}
        <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950 p-6 sm:p-10 text-white">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-cyan-300">Privacidad por diseño</p>
              <h3 className="mt-1 text-2xl font-semibold">La privacidad es parte de la arquitectura</h3>
            </div>
          </div>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PRIVACY_POINTS.map((point) => (
              <li key={point.title} className="space-y-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-cyan-200">
                  <point.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="font-semibold">{point.title}</p>
                <p className="text-sm leading-relaxed text-slate-300">{point.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
