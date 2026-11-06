import { useState } from "react";
import { Button } from "@/app/ui/button";
import { Input } from "@/app/ui/input";
import { Label } from "@/app/ui/label";
import { Textarea } from "@/app/ui/textarea";
import Link from "next/link";
import { BookOpen, Info, Laptop, MessageSquare, ShieldCheck, Users } from "lucide-react";
import { toast } from "sonner";

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    institution: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // El formulario todavía no está conectado a un servicio de envío.
    // No se debe simular un envío exitoso: se informa al usuario con honestidad.
    setTimeout(() => {
      toast.info("El envío de mensajes aún no está habilitado en esta versión. Tus datos no se enviaron ni se guardaron.");
      setIsSubmitting(false);
    }, 300);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contacto" aria-labelledby="contacto-titulo" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <p className="text-sm font-semibold uppercase tracking-wide text-indigo-700 mb-2">Contacto</p>
          <h2 id="contacto-titulo" className="text-3xl sm:text-4xl text-slate-900 mb-4 font-semibold">Evaluación institucional</h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Conoce los requisitos técnicos y operativos para evaluar AtenDynex en tu institución.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="bg-white rounded-3xl shadow-xl border border-slate-200 p-6 sm:p-8 lg:p-10 space-y-6">
            <div className="bg-slate-900 text-white rounded-2xl p-4 flex items-start gap-3">
              <div className="h-10 w-10 flex-shrink-0 rounded-xl bg-white/10 flex items-center justify-center">
                <MessageSquare className="h-5 w-5 text-cyan-200" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm text-slate-300">Consultas</p>
                <p className="text-base font-semibold">Dudas sobre implementación, requisitos y privacidad.</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name">Nombre completo</Label>
                <Input
                  id="name"
                  name="name"
                  placeholder="Nombre y apellido" autoComplete="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  disabled={isSubmitting}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Correo electrónico</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="nombre@institucion.edu" autoComplete="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  disabled={isSubmitting}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="institution">Institución</Label>
                <Input
                  id="institution"
                  name="institution"
                  placeholder="Universidad o colegio" autoComplete="organization"
                  value={formData.institution}
                  onChange={handleChange}
                  required
                  disabled={isSubmitting}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Mensaje</Label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="Cuéntanos sobre tu necesidad, tiempos y metas de implementación..."
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  required
                  disabled={isSubmitting}
                />
              </div>

              <p className="flex items-start gap-2 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-900 ring-1 ring-amber-200">
                <Info className="mt-0.5 h-4 w-4 flex-shrink-0" aria-hidden="true" />
                Versión de demostración: el formulario aún no envía mensajes ni guarda datos.
              </p>

              <Button type="submit" className="w-full h-11" disabled={isSubmitting}>
                {isSubmitting ? "Procesando…" : "Enviar mensaje"}
              </Button>
            </form>
          </div>

          <div className="space-y-8">
            <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6 sm:p-8">
              <h3 className="text-2xl text-slate-900 mb-3 font-semibold">Información de contacto</h3>
              <p className="text-slate-600 mb-6">
                Podemos ayudarte a evaluar requisitos, alcance y condiciones de adopción.
              </p>
              {/* TODO(equipo): publicar aquí correo, teléfono y dirección oficiales del proyecto cuando estén confirmados. */}
              <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-5 text-sm text-slate-600">
                Los canales oficiales de contacto del proyecto se publicarán próximamente.
              </div>

              <ul className="mt-6 space-y-4">
                <li className="flex items-start gap-4">
                  <div className="w-11 h-11 bg-indigo-50 ring-1 ring-indigo-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Users className="w-5 h-5 text-indigo-700" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">¿Eres estudiante o docente?</p>
                    <p className="text-sm text-slate-600">Solicita tu cuenta a la institución que coordina el curso.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="w-11 h-11 bg-indigo-50 ring-1 ring-indigo-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <BookOpen className="w-5 h-5 text-indigo-700" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">Documentación técnica</p>
                    <Link href="/documentacion" className="text-sm font-medium text-indigo-700 underline-offset-4 hover:underline">
                      Ver recursos de instalación y despliegue
                    </Link>
                  </div>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-indigo-700 to-indigo-900 rounded-3xl p-6 sm:p-8 text-white shadow-lg">
              <h3 className="text-xl mb-4 font-semibold">Antes de evaluar la plataforma</h3>
              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3">
                  <Laptop className="mt-0.5 h-5 w-5 flex-shrink-0 text-cyan-200" aria-hidden="true" />
                  <span className="text-indigo-50">Navegador actualizado y cámara compatible en el equipo del estudiante.</span>
                </li>
                <li className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 flex-shrink-0 text-cyan-200" aria-hidden="true" />
                  <span className="text-indigo-50">Consentimiento informado y protocolo aprobado por la institución.</span>
                </li>
                <li className="flex items-start gap-3">
                  <Info className="mt-0.5 h-5 w-5 flex-shrink-0 text-cyan-200" aria-hidden="true" />
                  <span className="text-indigo-50">Las inferencias están en evaluación y requieren revisión humana.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
