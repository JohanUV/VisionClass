import { Info } from "lucide-react";

type EvidenceNoticeProps = {
  className?: string;
};

/**
 * Aviso de interpretación para paneles que muestran indicadores heredados
 * ("atención", "riesgo"). Mientras el equipo científico define qué representa
 * `attention_score` (TECH_DEBT.md, H2/H3), la interfaz debe dejar claro que se
 * trata de evidencia observable no validada y no de una medición diagnóstica.
 */
export function EvidenceNotice({ className = "" }: EvidenceNoticeProps) {
  return (
    <div
      role="note"
      className={`flex items-start gap-3 rounded-xl border border-warning/40 bg-warning/10 px-4 py-3 text-sm text-foreground ${className}`}
    >
      <Info className="mt-0.5 h-4 w-4 flex-shrink-0 text-amber-700" aria-hidden="true" />
      <p>
        <span className="font-semibold">Cómo leer estos indicadores:</span> los valores de “atención” resumen evidencia
        observable registrada con consentimiento; no miden la atención interna, están en evaluación y deben
        interpretarse junto con su cobertura y con revisión humana. No son diagnósticos.
      </p>
    </div>
  );
}
