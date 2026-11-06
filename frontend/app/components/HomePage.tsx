import Image from "next/image";
import {
  ArrowRight,
  BookOpen,
  Cpu,
  FlaskConical,
  GraduationCap,
  LayoutDashboard,
  Lock,
  ScanFace,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Navbar } from "@/app/components/Navbar";
import { ArchitectureSection } from "@/app/components/ArchitectureSection";
import { AudienceSection } from "@/app/components/AudienceSection";
import { ConsentSection } from "@/app/components/ConsentSection";
import { AboutSection } from "@/app/components/AboutSection";
import { ContactSection } from "@/app/components/ContactSection";
import { Footer } from "@/app/components/Footer";

interface HomePageProps {
  onNavigateToLogin: () => void;
}

const HERO_FACTS = [
  { icon: Cpu, label: "Procesamiento", value: "Local" },
  { icon: Lock, label: "Privacidad", value: "Por diseño" },
  { icon: ShieldCheck, label: "Inferencias", value: "Revisión humana" },
];

const HERO_INDICATORS = [
  { label: "Orientación de la cabeza", value: "Hacia la pantalla", tone: "text-pink-300" },
  { label: "Mirada", value: "En el contenido", tone: "text-emerald-300" },
  { label: "Parpadeo (EAR)", value: "Normal · 0,29", tone: "text-amber-200" },
  { label: "Cobertura de señal", value: "96 % observable", tone: "text-sky-300" },
];

const HERO_USES = [
  {
    icon: GraduationCap,
    title: "Docentes",
    desc: "Identificar en qué tramos de una lección baja la estabilidad del grupo, con datos agregados.",
  },
  {
    icon: Users,
    title: "Estudiantes",
    desc: "Recibir retroalimentación sobre su propia sesión, con control del consentimiento.",
  },
  {
    icon: FlaskConical,
    title: "Investigadores",
    desc: "Validar el modelo dinámico con cobertura, incertidumbre y métricas por grupo.",
  },
];

const BENEFITS = [
  {
    icon: ScanFace,
    title: "Procesamiento local",
    desc: "Características faciales y oculares derivadas en el navegador con una cámara compatible.",
  },
  {
    icon: BookOpen,
    title: "Contenido y progreso",
    desc: "Lecciones de lectura y video, evaluaciones y registros de progreso organizados por curso.",
  },
  {
    icon: LayoutDashboard,
    title: "Revisión por roles",
    desc: "Paneles para estudiantes, docentes, observadores e investigadores con acceso autorizado.",
  },
];

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function HomePage({ onNavigateToLogin }: HomePageProps) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar onNavigateToLogin={onNavigateToLogin} />

      <main id="contenido-principal">
        {/* Hero */}
        <section
          id="inicio"
          aria-labelledby="hero-titulo"
          className="relative overflow-hidden pt-28 pb-20 md:pt-36 md:pb-32 lg:min-h-[720px]"
        >
          <div className="absolute inset-0 bg-[#0B1433]" aria-hidden="true" />
          <div className="absolute inset-y-0 right-0 w-full lg:w-[68%]" aria-hidden="true">
            {/* Foto: Wes Hicks / Unsplash (licencia Unsplash), reflejada horizontalmente. */}
            <div className="absolute inset-0 -scale-x-100">
              <Image
                src="/brand/hero-estudiante.jpg"
                alt=""
                fill
                priority
                sizes="(min-width: 1024px) 68vw, 100vw"
                className="object-cover object-left"
              />
            </div>
            {/* Capa ilustrativa de detección, en coordenadas de la foto (1920×1280) */}
            <svg
              viewBox="0 0 1920 1280"
              preserveAspectRatio="xMaxYMid slice"
              className="absolute inset-0 h-full w-full"
            >
              <g fill="none" stroke="#67E8F9" strokeLinecap="round">
                <rect x="1080" y="170" width="320" height="370" rx="14" strokeWidth="2" strokeOpacity="0.45" />
                <path
                  d="M1080 225 V170 H1135 M1345 170 H1400 V225 M1400 485 V540 H1345 M1135 540 H1080 V485"
                  strokeWidth="8"
                />
              </g>
              <g transform="translate(1080 112)">
                <rect width="330" height="46" rx="10" fill="#67E8F9" />
                <circle cx="26" cy="23" r="8" fill="#047857" />
                <text x="46" y="31" fontSize="23" fontWeight="700" fill="#0B1433">
                  Rostro detectado · 0,97
                </text>
              </g>
              <g fill="#FDE68A">
                <circle cx="1173" cy="341" r="7" />
                <circle cx="1254" cy="337" r="7" />
              </g>
              <path
                d="M1173 341 L1020 640 M1254 337 L1080 650"
                stroke="#FDE68A"
                strokeWidth="4"
                strokeDasharray="12 10"
              />
            </svg>
            {/* Indicadores ilustrativos */}
            <ul className="hidden lg:grid absolute right-6 top-[54%] w-[26rem] grid-cols-2 gap-2.5">
              {HERO_INDICATORS.map((ind) => (
                <li
                  key={ind.label}
                  className="rounded-xl bg-slate-950/75 px-4 py-2.5 backdrop-blur-sm ring-1 ring-white/15"
                >
                  <p className={`text-xs font-semibold ${ind.tone}`}>{ind.label}</p>
                  <p className="text-sm font-semibold text-white">{ind.value}</p>
                </li>
              ))}
              <li className="col-span-2 flex items-center gap-2 rounded-full bg-emerald-900/90 px-4 py-2 ring-1 ring-emerald-400">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                <span className="text-sm font-semibold text-emerald-50">Estado: orientado a la tarea</span>
              </li>
              <li className="col-span-2 text-[11px] text-slate-200">Ejemplo ilustrativo · procesamiento local</li>
            </ul>
          </div>
          {/* Velo para garantizar contraste del texto sobre la ilustración */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#0B1433] via-[#0B1433]/90 to-[#0B1433]/30 lg:from-[#0B1433] lg:from-35% lg:via-[#0B1433]/70 lg:via-50% lg:to-transparent lg:to-75%"
            aria-hidden="true"
          />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-slate-50" aria-hidden="true" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-0">
            <div className="max-w-2xl space-y-7 text-white">
              <p className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-sm text-white backdrop-blur-sm">
                <span className="inline-block h-2 w-2 rounded-full bg-emerald-300" aria-hidden="true" />
                Piloto de investigación · Educación superior
              </p>
              <h1 id="hero-titulo" className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.1] tracking-tight">
                Comprende cómo evoluciona la{" "}
                <span className="bg-gradient-to-r from-cyan-200 to-white bg-clip-text text-transparent">
                  atención observable
                </span>{" "}
                en tus clases virtuales
              </h1>
              <p className="text-base sm:text-lg text-slate-100 leading-relaxed">
                AtenDynex analiza en el propio navegador señales visuales autorizadas —orientación de la cabeza, mirada y
                parpadeo— y las combina con la interacción en lecturas y videos para estimar, ventana a ventana, qué tan
                estable es la evidencia de atención durante cada lección. Ninguna imagen sale del dispositivo y cada
                resultado muestra su cobertura e incertidumbre.
              </p>

              <div>
                <h2 className="text-sm font-semibold uppercase tracking-wide text-cyan-200">¿Para qué sirve?</h2>
                <ul className="mt-3 grid gap-3 sm:grid-cols-3">
                  {HERO_USES.map((use) => (
                    <li
                      key={use.title}
                      className="rounded-2xl bg-white/10 border border-white/15 px-4 py-3 backdrop-blur-sm"
                    >
                      <use.icon className="h-5 w-5 text-cyan-200" aria-hidden="true" />
                      <p className="mt-2 font-semibold text-white">{use.title}</p>
                      <p className="mt-1 text-sm text-slate-200 leading-snug">{use.desc}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <button
                  type="button"
                  onClick={onNavigateToLogin}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white text-indigo-800 font-semibold shadow-lg hover:-translate-y-0.5 hover:shadow-xl transition"
                >
                  Iniciar sesión
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToId("como-funciona")}
                  className="inline-flex items-center justify-center px-6 py-3 rounded-xl border border-white/40 text-white font-semibold hover:bg-white/10 transition"
                >
                  Ver cómo funciona
                </button>
              </div>

              <dl className="flex flex-wrap gap-x-6 gap-y-2 pt-1 text-sm">
                {HERO_FACTS.map((item) => (
                  <div key={item.label} className="flex items-center gap-2">
                    <item.icon className="h-4 w-4 text-cyan-200" aria-hidden="true" />
                    <dt className="text-slate-300">{item.label}:</dt>
                    <dd className="font-semibold text-white">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* Beneficios */}
        <section aria-labelledby="beneficios-titulo" className="px-4 sm:px-6 lg:px-8 py-16">
          <div className="max-w-7xl mx-auto space-y-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-indigo-700">Por qué AtenDynex</p>
              <h2 id="beneficios-titulo" className="mt-2 text-3xl sm:text-4xl font-semibold text-slate-900">
                Herramientas para evidencia educativa observable
              </h2>
              <p className="text-slate-600 mt-3 max-w-2xl text-lg">
                Procesamiento local, minimización de datos y resultados sujetos a revisión humana.
              </p>
            </div>
            <button
              type="button"
              onClick={onNavigateToLogin}
              className="inline-flex items-center gap-2 self-start md:self-auto px-5 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold shadow hover:bg-slate-800 transition"
            >
              Acceder a la plataforma
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {BENEFITS.map((card) => (
              <article
                key={card.title}
                className="rounded-2xl bg-white border border-slate-200 shadow-sm p-6 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="h-12 w-12 rounded-xl bg-indigo-50 text-indigo-700 ring-1 ring-indigo-100 flex items-center justify-center mb-4">
                  <card.icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900">{card.title}</h3>
                <p className="text-sm text-slate-600 mt-2 leading-relaxed">{card.desc}</p>
              </article>
            ))}
          </div>
          </div>
        </section>

        <AudienceSection />
        <ArchitectureSection />
        <ConsentSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
