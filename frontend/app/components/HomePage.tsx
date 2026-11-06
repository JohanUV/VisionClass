import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Cpu,
  Eye,
  LayoutDashboard,
  Lock,
  ScanFace,
  ShieldCheck,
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
        <section id="inicio" aria-labelledby="hero-titulo" className="relative overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28">
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-700 via-indigo-600 to-slate-900" aria-hidden="true" />
          <div
            className="absolute inset-0 opacity-[0.12] [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:24px_24px]"
            aria-hidden="true"
          />
          <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-cyan-400/30 blur-3xl" aria-hidden="true" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-slate-50" aria-hidden="true" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-0 grid lg:grid-cols-[1.1fr_1fr] gap-12 items-center">
            <div className="space-y-7 text-white">
              <p className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-sm text-white">
                <span className="inline-block h-2 w-2 rounded-full bg-emerald-300" aria-hidden="true" />
                Piloto de investigación en educación superior
              </p>
              <h1 id="hero-titulo" className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.1] tracking-tight">
                Cursos en línea con registro de{" "}
                <span className="bg-gradient-to-r from-cyan-200 to-white bg-clip-text text-transparent">
                  evidencia observable
                </span>
              </h1>
              <p className="text-base sm:text-lg text-indigo-50 max-w-xl leading-relaxed">
                AtenDynex registra evidencia observable —no la atención interna— durante cursos virtuales universitarios.
                Las señales se procesan en el navegador, cada indicador muestra su cobertura e incertidumbre y las
                inferencias se revisan por personas.
              </p>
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
              <dl className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-sm">
                {HERO_FACTS.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center gap-3 rounded-2xl bg-white/10 border border-white/15 px-4 py-3 backdrop-blur-sm sm:block"
                  >
                    <item.icon className="h-5 w-5 text-cyan-200 sm:mb-2" aria-hidden="true" />
                    <div>
                      <dt className="text-indigo-100">{item.label}</dt>
                      <dd className="text-lg font-semibold text-white">{item.value}</dd>
                    </div>
                  </div>
                ))}
              </dl>
            </div>

            {/* Vista previa ilustrativa de una sesión */}
            <figure className="relative" aria-label="Ilustración de una sesión de estudio con procesamiento local">
              <div className="rounded-3xl bg-white shadow-2xl p-5 sm:p-6 space-y-4 border border-slate-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium text-slate-500">Sesión de estudio</p>
                    <p className="text-lg font-semibold text-slate-900">Con consentimiento</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 ring-1 ring-emerald-200">
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Activo
                  </span>
                </div>

                <div className="rounded-2xl bg-slate-900 text-white px-4 py-5 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm text-slate-300">Procesamiento local</p>
                    <p className="text-lg font-semibold leading-snug">Características faciales y oculares</p>
                  </div>
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-white/10">
                    <Eye className="h-6 w-6 text-cyan-200" aria-hidden="true" />
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <div className="flex items-center justify-between text-xs text-slate-600">
                    <span className="font-medium">Ventanas observables</span>
                    <span>Ejemplo ilustrativo</span>
                  </div>
                  <div className="mt-3 flex h-12 items-end gap-1" aria-hidden="true">
                    {[60, 72, 68, 80, 30, 0, 74, 82, 78, 85, 70, 76].map((h, i) => (
                      <span
                        key={i}
                        className={`flex-1 rounded-sm ${h === 0 ? "h-1 bg-slate-300" : "bg-indigo-500/80"}`}
                        style={h === 0 ? undefined : { height: `${h}%` }}
                      />
                    ))}
                  </div>
                  <p className="mt-2 text-[11px] text-slate-500">Las barras grises representan ventanas sin señal suficiente.</p>
                </div>

                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="rounded-xl border border-slate-200 bg-white px-4 py-3">
                    <p className="text-slate-500">Cobertura</p>
                    <p className="text-base font-semibold text-slate-900">Señal observable</p>
                  </div>
                  <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3">
                    <p className="text-amber-800">Inferencias</p>
                    <p className="text-base font-semibold text-slate-900">En evaluación</p>
                  </div>
                </div>
              </div>
            </figure>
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
