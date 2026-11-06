"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { ObserverPanel } from "../components/ObserverPanel";
import { RolePageHeader } from "../components/shared/RolePageHeader";
import { useAuth } from "../context/AuthContext";
import { OBSERVER_ANNOTATION_ENABLED } from "../lib/features";

export default function ObserverPage() {
  const router = useRouter();
  const { token } = useAuth();

  useEffect(() => {
    if (!token) router.push("/login");
  }, [router, token]);

  if (!OBSERVER_ANNOTATION_ENABLED) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <RolePageHeader roleLabel="Observador" pageTitle="Observación no disponible" />
        <main id="contenido-principal" className="mx-auto max-w-3xl space-y-4 p-6">
          <h1 className="text-2xl font-semibold">Panel de observación no disponible en este entorno</h1>
          <p className="text-muted-foreground">
            La anotación ciega de observadores forma parte del piloto y permanece desactivada hasta su habilitación
            formal (requiere activar el piloto y la anotación de observadores en el servidor y en la interfaz).
          </p>
          <div className="rounded-xl border border-border bg-card p-4 text-sm">
            <h2 className="mb-2 font-semibold">Qué hará este panel cuando esté habilitado</h2>
            <ul className="list-disc space-y-1 pl-5 text-muted-foreground">
              <li>Mostrar ventanas de observación programadas por el docente, con código de puesto y cuenta regresiva.</li>
              <li>Registrar solo conducta visible, sin imágenes, nombres, notas ni predicciones del sistema.</li>
              <li>Mantener oculta la respuesta del otro observador (observación ciega).</li>
            </ul>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <RolePageHeader roleLabel="Observador" pageTitle="Observación" />
      <main id="contenido-principal" className="mx-auto max-w-4xl space-y-6 p-6">
        <div>
          <h1 className="text-3xl font-semibold">Panel del observador</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Observa presencialmente el código y puesto indicados. Este panel no transmite video ni muestra nombres, notas o predicciones.
          </p>
        </div>
        <ObserverPanel />
      </main>
    </div>
  );
}
