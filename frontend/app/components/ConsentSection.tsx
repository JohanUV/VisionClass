import Link from "next/link";
import { Check, X } from "lucide-react";

const STEPS = [
  {
    title: "Lees qué se procesa",
    description: "Antes de activar la cámara se muestra el texto de consentimiento aprobado y su versión.",
  },
  {
    title: "Eliges las finalidades",
    description: "Procesamiento local, guardado de datos derivados y uso para investigación se autorizan por separado. Rechazar la investigación no impide cursar.",
  },
  {
    title: "Calibras y estudias",
    description: "Cuando corresponde, una breve calibración local ajusta la señal; luego sigues tus lecciones con normalidad.",
  },
  {
    title: "Pausas o revocas cuando quieras",
    description: "Puedes pausar la cámara o revocar el consentimiento para detener la captura.",
  },
];

const PROCESSED = [
  "Características derivadas de rostro, cabeza y ojos",
  "Calidad de la señal y ventanas no observables",
  "Progreso en lecciones y resultado de la evaluación",
];

const NOT_CAPTURED = [
  "Imágenes o video transmitidos o guardados (modo predeterminado)",
  "Audio",
  "Diagnósticos o etiquetas sobre tu estado mental",
];

export function ConsentSection() {
  return (
    <section id="consentimiento" aria-labelledby="consentimiento-titulo" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto grid gap-10 lg:grid-cols-2 lg:gap-14">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-indigo-700">Consentimiento y transparencia</p>
          <h2 id="consentimiento-titulo" className="mt-2 text-3xl sm:text-4xl font-semibold text-slate-900">
            Antes de encender la cámara, decides tú
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            La cámara solo se usa dentro de una sesión de curso y con consentimiento informado vigente. El permiso del
            navegador no sustituye ese consentimiento.
          </p>

          <ol className="mt-8 space-y-5">
            {STEPS.map((step, index) => (
              <li key={step.title} className="flex gap-4">
                <span
                  className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-indigo-600 text-sm font-semibold text-white"
                  aria-hidden="true"
                >
                  {index + 1}
                </span>
                <div>
                  <p className="font-semibold text-slate-900">{step.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="space-y-5 lg:pt-10">
          <div className="rounded-3xl border border-emerald-200 bg-emerald-50/60 p-6 sm:p-7">
            <h3 className="text-lg font-semibold text-slate-900">Qué se procesa</h3>
            <ul className="mt-4 space-y-3">
              {PROCESSED.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-slate-800">
                  <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-emerald-700 text-white">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-7">
            <h3 className="text-lg font-semibold text-slate-900">Qué no se captura</h3>
            <ul className="mt-4 space-y-3">
              {NOT_CAPTURED.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-slate-800">
                  <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-slate-700 text-white">
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <p className="text-sm text-slate-600">
            Más detalles en la{" "}
            <Link href="/privacidad" className="font-medium text-indigo-700 underline underline-offset-4">
              política de privacidad
            </Link>{" "}
            y los{" "}
            <Link href="/terminos" className="font-medium text-indigo-700 underline underline-offset-4">
              términos de uso
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
