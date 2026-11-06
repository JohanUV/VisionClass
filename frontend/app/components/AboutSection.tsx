import {
  Activity,
  CheckCircle2,
  FlaskConical,
  Info,
  Scale,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

type Objective = {
  code: string;
  icon: LucideIcon;
  title: string;
  description: string;
  points: string[];
};

const OBJECTIVES: Objective[] = [
  {
    code: "OE1",
    icon: Activity,
    title: "Dinámica temporal bajo restricciones",
    description:
      "Modelar cómo evoluciona la evidencia observable durante la sesión y adaptar la ejecución a los recursos del equipo.",
    points: [
      "Nivel, tendencia, volatilidad, persistencia, transiciones, episodios y recuperación",
      "Perfiles de ejecución con histéresis y fallback seguro",
    ],
  },
  {
    code: "OE2",
    icon: Scale,
    title: "Validez multimétodo",
    description:
      "Contrastar la señal con anotaciones humanas, autoinforme y desempeño, sin convertirla en una etiqueta diagnóstica.",
    points: [
      "Estado explícito de no observable y cobertura",
      "Calibración, incertidumbre y equidad desagregada",
    ],
  },
  {
    code: "OE3",
    icon: ShieldCheck,
    title: "Privacidad y consentimiento por diseño",
    description:
      "Procesar en el dispositivo, minimizar datos y ofrecer paneles por rol que muestren tendencias agregadas con sus límites.",
    points: [
      "Consentimiento por finalidad, revocación y retención limitada",
      "Piloto universitario autorizado y supervisado",
    ],
  },
];

const PRINCIPLES = [
  "Registra evidencia observable, no la atención interna",
  "Cada indicador se muestra con cobertura e incertidumbre",
  "Sin etiquetas diagnósticas ni comparaciones entre estudiantes",
  "Resultados para interpretación humana dentro del protocolo",
];

export function AboutSection() {
  return (
    <section
      id="nosotros"
      aria-labelledby="nosotros-titulo"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-50 to-white"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-10 lg:gap-14 items-start mb-14">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-indigo-700 mb-2">Proyecto de investigación</p>
            <h2 id="nosotros-titulo" className="text-3xl sm:text-4xl text-slate-900 mb-4 font-semibold">
              Un artefacto de investigación, no un producto comercial
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              AtenDynex es el artefacto de una investigación en Ciencia del Diseño (DSR) sobre el modelado dinámico de
              la estabilidad atencional en tiempo real en educación superior, mediante una arquitectura edge adaptativa
              bajo restricciones computacionales.
            </p>
            <div className="mt-6 flex items-start gap-3 rounded-2xl bg-amber-50 p-4 text-sm text-amber-950 ring-1 ring-amber-200">
              <Info className="mt-0.5 h-5 w-5 flex-shrink-0 text-amber-700" aria-hidden="true" />
              <p>
                Su uso previsto es un piloto universitario supervisado, con consentimiento informado y autorización
                institucional. Los modelos e inferencias siguen en evaluación.
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700 ring-1 ring-indigo-100">
                <FlaskConical className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="text-lg font-semibold text-slate-900">Principios de interpretación</h3>
            </div>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {PRINCIPLES.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-indigo-600" aria-hidden="true" />
                  <p className="text-sm text-slate-700">{item}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <h3 className="mb-6 text-lg font-semibold text-slate-900">Objetivos específicos</h3>
        <div className="grid md:grid-cols-3 gap-6">
          {OBJECTIVES.map((objective) => (
            <article
              key={objective.code}
              className="flex flex-col bg-white p-6 sm:p-7 rounded-2xl border border-slate-200 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 bg-indigo-50 text-indigo-700 ring-1 ring-indigo-100 rounded-xl flex items-center justify-center">
                  <objective.icon className="w-6 h-6" aria-hidden="true" />
                </div>
                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">
                  {objective.code}
                </span>
              </div>
              <h4 className="mt-4 text-lg text-slate-900 font-semibold">{objective.title}</h4>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{objective.description}</p>
              <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-700">
                {objective.points.map((point) => (
                  <li key={point} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-indigo-500" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
