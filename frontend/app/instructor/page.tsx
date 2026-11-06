"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";
import { InstructorNavbar } from "./components/InstructorNavbar";
import { InicioProfesor } from "./components/InicioProfesor";
import { MaterialesSection } from "./components/MaterialesSection";
import { EstadisticasProfesor } from "./components/EstadisticasProfesor";
import { TeacherGroupDashboardSection } from "./components/TeacherGroupDashboardSection";
import { GradeReportSection } from "./components/GradeReportSection";
import { TEACHER_GROUP_DASHBOARD_ENABLED } from "../lib/features";
import { OBSERVER_ANNOTATION_ENABLED } from "../lib/features";
import { ObserverPanel } from "../components/ObserverPanel";

type TabId = "inicio" | "materiales" | "estadisticas" | "observacion";

export default function InstructorPage() {
  const router = useRouter();
  const { token } = useAuth();
  const [activeTab, setActiveTab] = useState<TabId>("inicio");

  useEffect(() => {
    if (!token) {
      router.push("/login");
    }
  }, [token, router]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const syncFromHash = () => {
      const hash = window.location.hash.replace("#", "");
      if (hash === "inicio" || hash === "materiales" || hash === "estadisticas" || (hash === "observacion" && OBSERVER_ANNOTATION_ENABLED)) {
        setActiveTab(hash);
      }
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  const initialHashSyncedRef = useRef(false);
  useEffect(() => {
    if (typeof window === "undefined") return;
    // En el primer render se respeta el hash de la URL (enlace directo a una pestaña).
    if (!initialHashSyncedRef.current) {
      initialHashSyncedRef.current = true;
      if (window.location.hash) return;
    }
    const current = window.location.hash.replace("#", "");
    if (current !== activeTab) {
      window.location.hash = activeTab;
    }
  }, [activeTab]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-muted via-background to-muted">
      <InstructorNavbar activeTab={activeTab} onTabChange={setActiveTab} />

      <main id="contenido-principal" tabIndex={-1} className="max-w-6xl mx-auto px-4 lg:px-2 py-6 space-y-6 focus:outline-none">
        {activeTab === "inicio" && (
          <div className="space-y-6">
            <div className="flex flex-col gap-2">
              <h1 className="text-2xl font-semibold text-foreground">Bienvenido, docente</h1>
              <p className="text-sm text-muted-foreground">
                Gestiona tus cursos, revisa la evidencia observable agregada de tus grupos y ajusta el contenido.
              </p>
            </div>
            <InicioProfesor onTabChange={setActiveTab} />
          </div>
        )}

        {activeTab === "materiales" && (
          <div className="space-y-4">
            <div>
              <h1 className="text-2xl font-semibold text-foreground">Cursos y materiales</h1>
              <p className="text-sm text-muted-foreground">
                Crea cursos, organiza módulos y lecciones, y publica lecturas, videos y evaluaciones.
              </p>
            </div>
            <MaterialesSection />
          </div>
        )}

        {activeTab === "estadisticas" && (
          <div className="space-y-8">
            <div>
              <h1 className="text-2xl font-semibold text-foreground">
                {TEACHER_GROUP_DASHBOARD_ENABLED ? "Evidencia grupal y calificaciones" : "Estadísticas y calificaciones"}
              </h1>
              <p className="text-sm text-muted-foreground">
                Calificaciones de evaluaciones y evidencia observable agregada; no son diagnósticos individuales.
              </p>
            </div>
            <GradeReportSection />
            {TEACHER_GROUP_DASHBOARD_ENABLED ? (
              <TeacherGroupDashboardSection />
            ) : (
              <>
                <EstadisticasProfesor />
              </>
            )}
          </div>
        )}

        {activeTab === "observacion" && OBSERVER_ANNOTATION_ENABLED && (
          <div className="space-y-4">
            <h1 className="text-2xl font-semibold text-foreground">Observación</h1>
            <ObserverPanel allowScheduling />
          </div>
        )}
      </main>
    </div>
  );
}
