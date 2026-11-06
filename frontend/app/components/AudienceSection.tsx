import {
  Building2,
  FlaskConical,
  GraduationCap,
  Presentation,
  Settings,
  UserSearch,
  type LucideIcon,
} from "lucide-react";

type Audience = {
  icon: LucideIcon;
  role: string;
  summary: string;
  points: string[];
};

const AUDIENCES: Audience[] = [
  {
    icon: GraduationCap,
    role: "Estudiantes",
    summary: "Cursan un curso virtual con lecciones de lectura y video y una evaluación final.",
    points: [
      "Deciden qué finalidades autorizan y pueden revocar",
      "Ven su propia evidencia con cobertura e incertidumbre",
    ],
  },
  {
    icon: Presentation,
    role: "Docentes",
    summary: "Gestionan materiales y revisan resultados del grupo.",
    points: [
      "Vistas agregadas, no vigilancia individual",
      "Sin etiquetas diagnósticas ni rankings",
    ],
  },
  {
    icon: UserSearch,
    role: "Observadores",
    summary: "Anotan la conducta visible por ventanas de tiempo sincronizadas.",
    points: [
      "Anotación ciega respecto de la inferencia",
      "Opción explícita de no observable",
    ],
  },
  {
    icon: FlaskConical,
    role: "Investigadores",
    summary: "Analizan datos agregados dentro del protocolo aprobado.",
    points: [
      "Evidencia de validez y equidad desagregada",
      "Exportación seudonimizada con token de un solo uso",
    ],
  },
  {
    icon: Settings,
    role: "Administradores",
    summary: "Gestionan usuarios, cursos y configuraciones de la plataforma.",
    points: ["Acceso diferenciado por rol", "Alta y gestión de cuentas institucionales"],
  },
  {
    icon: Building2,
    role: "Institución y comité de ética",
    summary: "Evalúan la adopción y autorizan el piloto.",
    points: ["Documentación técnica y de privacidad", "Consentimiento y protocolo versionados"],
  },
];

export function AudienceSection() {
  return (
    <section id="para-quien" aria-labelledby="para-quien-titulo" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mb-12">
          <p className="text-sm font-semibold uppercase tracking-wide text-indigo-700">¿Para quién es?</p>
          <h2 id="para-quien-titulo" className="mt-2 text-3xl sm:text-4xl font-semibold text-slate-900">
            Un panel distinto para cada rol del piloto
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Pensado para educación superior. Cada persona ve solo la información que su rol y el protocolo autorizan.
          </p>
        </div>

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {AUDIENCES.map((audience) => (
            <li
              key={audience.role}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700 ring-1 ring-indigo-100">
                  <audience.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900">{audience.role}</h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{audience.summary}</p>
              <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-700">
                {audience.points.map((point) => (
                  <li key={point} className="flex gap-2">
                    <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-cyan-600" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
