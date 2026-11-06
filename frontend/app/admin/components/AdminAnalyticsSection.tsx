"use client";

import { useMemo, useState } from "react";
import {
  AlertTriangle,
  Building2,
  Download,
  Eye,
  GraduationCap,
  Settings,
  Shield,
  Target,
  UserX,
  Users,
} from "lucide-react";
import { Button } from "../../ui/button";
import { EvidenceNotice } from "@/app/components/shared/EvidenceNotice";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../ui/tabs";
import { Progress } from "../../ui/progress";
import { Badge } from "../../ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../ui/select";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type {
  AdminAnalyticsData,
  DropoutCase,
  PrivacyPolicySetting,
  ResearchPermission,
} from "../types";

type Props = {
  data: AdminAnalyticsData;
  onUpdatePolicy: (id: number, value: string) => void;
  onUpdateResearchStatus: (id: number, status: ResearchPermission["status"]) => void;
};

export function AdminAnalyticsSection({ data, onUpdatePolicy, onUpdateResearchStatus }: Props) {
  const [selectedFaculty, setSelectedFaculty] = useState("all");
  const [policyValues, setPolicyValues] = useState<Record<number, string>>({});
  const [levelFilter, setLevelFilter] = useState<DropoutCase["riskLevel"] | "all">("all");
  const [exportNotice, setExportNotice] = useState<string | null>(null);

  const facultyMetrics = useMemo(() => data.faculty_metrics || [], [data.faculty_metrics]);
  const dropoutPrediction = data.dropout_prediction || [];
  const institutionalTrend = data.institutional_trend || [];
  const researchPermissions = data.research_permissions || [];
  const privacyPolicies = data.privacy_policies || [];

  const visibleCases =
    levelFilter === "all" ? dropoutPrediction : dropoutPrediction.filter((item) => item.riskLevel === levelFilter);

  const levelLabels: Record<DropoutCase["riskLevel"], string> = {
    critical: "Prioridad crítica",
    high: "Prioridad alta",
    medium: "Prioridad media",
  };

  // Exporta solo métricas agregadas por categoría (sin nombres ni casos individuales).
  const exportAggregatedCsv = () => {
    if (!facultyMetrics.length) {
      setExportNotice("No hay métricas agregadas para exportar todavía.");
      return;
    }
    const header = [
      "categoria",
      "estudiantes",
      "docentes",
      "cursos",
      "indicador_atencion_observable_promedio_pct",
      "calificacion_promedio_pct",
      "tasa_completacion_pct",
      "indicador_exploratorio_desvinculacion_pct",
    ];
    const escape = (value: string | number) => `"${String(value).replace(/"/g, '""')}"`;
    const rows = facultyMetrics.map((item) =>
      [item.name, item.students, item.professors, item.courses, item.avgAttention, item.avgGrade, item.completionRate, item.dropoutRisk]
        .map(escape)
        .join(",")
    );
    const blob = new Blob([[header.join(","), ...rows].join("\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "atendynex-metricas-agregadas.csv";
    anchor.click();
    URL.revokeObjectURL(url);
    setExportNotice(`Se descargó un CSV con ${facultyMetrics.length} categorías (solo datos agregados).`);
  };

  const filteredFaculty = useMemo(() => {
    if (selectedFaculty === "all") return facultyMetrics;
    return facultyMetrics.filter((faculty) => faculty.name.toLowerCase() === selectedFaculty);
  }, [facultyMetrics, selectedFaculty]);

  const getRiskStyles = (level: DropoutCase["riskLevel"]) => {
    if (level === "critical") {
      return { border: "border-destructive", pill: "bg-destructive/10 text-destructive" };
    }
    if (level === "high") {
      return { border: "border-warning", pill: "bg-warning/10 text-warning" };
    }
    return { border: "border-warning", pill: "bg-warning/10 text-warning" };
  };

  const getStatusBadge = (status: ResearchPermission["status"]) => {
    switch (status) {
      case "approved":
        return <Badge className="bg-success text-[var(--success-foreground)]">Aprobado</Badge>;
      case "pending":
        return <Badge className="bg-warning text-[var(--warning-foreground)]">Pendiente</Badge>;
      default:
        return <Badge variant="destructive">Rechazado</Badge>;
    }
  };

  const handlePolicyChange = (policy: PrivacyPolicySetting, value: string) => {
    setPolicyValues((prev) => ({ ...prev, [policy.id]: value }));
  };

  const resolvePolicyValue = (policy: PrivacyPolicySetting) =>
    policyValues[policy.id] ?? policy.current_value;

  return (
    <section className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-3xl mb-2">Análisis institucional</h1>
          <p className="text-muted-foreground">Métricas agregadas, análisis exploratorio y gestión de privacidad</p>
          <EvidenceNotice className="mt-4" />
        </div>
        <div className="flex flex-col items-start gap-2 sm:items-end">
          <Button variant="outline" size="sm" onClick={exportAggregatedCsv}>
            <Download className="w-4 h-4 mr-2" aria-hidden="true" />
            Exportar métricas agregadas (CSV)
          </Button>
          <p role="status" aria-live="polite" className="max-w-xs text-xs text-muted-foreground sm:text-right">
            {exportNotice}
          </p>
        </div>
      </div>

      <Tabs defaultValue="metrics" className="space-y-8">
        <TabsList className="h-auto flex-wrap justify-start bg-card p-1 rounded-lg shadow-sm">
          <TabsTrigger value="metrics">Métricas por categoría de curso</TabsTrigger>
          <TabsTrigger value="prediction">Análisis exploratorio</TabsTrigger>
          <TabsTrigger value="research">Permisos de investigación</TabsTrigger>
          <TabsTrigger value="privacy">Políticas de privacidad</TabsTrigger>
        </TabsList>

        <TabsContent value="metrics" className="space-y-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-6 w-full">
              <div className="bg-card rounded-xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Users className="w-6 h-6 text-primary" />
                  </div>
                </div>
                <div className="text-3xl mb-1">
                  {facultyMetrics.reduce((sum, item) => sum + item.students, 0)}
                </div>
                <div className="text-sm text-muted-foreground">Suma de estudiantes por categoría</div>
              </div>

              <div className="bg-card rounded-xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center">
                    <GraduationCap className="w-6 h-6 text-success" />
                  </div>
                </div>
                <div className="text-3xl mb-1">
                  {facultyMetrics.reduce((sum, item) => sum + item.professors, 0)}
                </div>
                <div className="text-sm text-muted-foreground">Docentes con cursos activos</div>
              </div>

              <div className="bg-card rounded-xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Eye className="w-6 h-6 text-primary" />
                  </div>
                </div>
                <div className="text-3xl mb-1">
                  {(() => {
                    const value = facultyMetrics.length
                      ? Math.round(facultyMetrics.reduce((sum, item) => sum + item.avgAttention, 0) / facultyMetrics.length)
                      : 0;
                    // 0 % con el indicador heredado suele significar ausencia de sesiones con señal.
                    return value > 0 ? `${value}%` : <span className="text-xl">Sin datos observables</span>;
                  })()}
                </div>
                <div className="text-sm text-muted-foreground">Indicador de atención observable (promedio)</div>
              </div>

              <div className="bg-card rounded-xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-warning/10 rounded-lg flex items-center justify-center">
                    <AlertTriangle className="w-6 h-6 text-warning" />
                  </div>
                </div>
                <div className="text-3xl mb-1">
                  {facultyMetrics.length ? Math.round(
                        facultyMetrics.reduce((sum, item) => sum + item.dropoutRisk, 0) / facultyMetrics.length
                      ) : 0}
                  %
                </div>
                <div className="text-sm text-muted-foreground">Indicador exploratorio de desvinculación</div>
              </div>
            </div>

            <div className="w-full md:max-w-xs">
              <div id="admin-category-filter-label" className="text-xs text-muted-foreground mb-2">Filtrar por categoría de curso</div>
              <Select value={selectedFaculty} onValueChange={setSelectedFaculty}>
                <SelectTrigger aria-labelledby="admin-category-filter-label">
                  <SelectValue placeholder="Todas las facultades" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas</SelectItem>
                  {facultyMetrics.map((faculty) => (
                    <SelectItem key={faculty.id} value={faculty.name.toLowerCase()}>
                      {faculty.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="bg-card rounded-xl shadow-sm overflow-hidden">
            <div className="p-6 border-b">
              <h3 className="text-lg">Comparativa por categoría de curso</h3>
            </div>
            <div className="divide-y">
              {filteredFaculty.map((faculty) => (
                <div key={faculty.id} className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Building2 className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="mb-1">{faculty.name}</h4>
                        <p className="text-sm text-muted-foreground">
                          {faculty.students} estudiantes · {faculty.professors} docentes · {faculty.courses} cursos
                        </p>
                      </div>
                    </div>
                    <Badge className={faculty.trend.startsWith("+") ? "bg-success text-[var(--success-foreground)]" : "bg-destructive text-destructive-foreground"}>
                      <span className="sr-only">Tendencia: </span>
                      {faculty.trend}
                    </Badge>
                  </div>

                  <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <div className="text-sm text-muted-foreground mb-2">Atención observable (indicador)</div>
                      <div className="flex items-center gap-2">
                        <div className="text-2xl text-primary">{faculty.avgAttention}%</div>
                      </div>
                      <Progress value={faculty.avgAttention} className="h-2 mt-2" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground mb-2">Calificación promedio</div>
                      <div className="flex items-center gap-2">
                        <div className="text-2xl text-primary">{faculty.avgGrade}%</div>
                      </div>
                      <Progress value={faculty.avgGrade} className="h-2 mt-2" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground mb-2">Tasa de completación</div>
                      <div className="flex items-center gap-2">
                        <div className="text-2xl text-success">{faculty.completionRate}%</div>
                      </div>
                      <Progress value={faculty.completionRate} className="h-2 mt-2" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground mb-2">Indicador exploratorio de desvinculación</div>
                      <div className="flex items-center gap-2">
                        <div className="text-2xl text-destructive">{faculty.dropoutRisk}%</div>
                      </div>
                      <Progress value={faculty.dropoutRisk} className="h-2 mt-2 [&>div]:bg-destructive" aria-hidden="true" />
                    </div>
                  </div>
                </div>
              ))}
              {filteredFaculty.length === 0 && (
                <div className="p-6 text-sm text-muted-foreground">No hay datos para la categoría seleccionada.</div>
              )}
            </div>
          </div>

          <div className="bg-card rounded-xl p-6 shadow-sm">
            <h3 className="text-lg mb-2">Evolución institucional</h3>
            <p className="mb-6 text-sm text-muted-foreground">
              Eje izquierdo: estudiantes activos. Eje derecho: indicador de atención observable promedio (%). La tabla
              siguiente resume los mismos datos en texto.
            </p>
            {institutionalTrend.length === 0 ? (
              <p className="text-sm text-muted-foreground">Aún no hay datos suficientes para mostrar la evolución.</p>
            ) : (
            <>
            <div aria-hidden="true">
            <ResponsiveContainer width="100%" height={350}>
              <AreaChart data={institutionalTrend}>
                <defs>
                  <linearGradient id="colorStudents" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorAttentionInst" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--secondary)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="var(--secondary)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis dataKey="month" stroke="var(--muted-foreground)" />
                <YAxis yAxisId="left" stroke="var(--muted-foreground)" />
                <YAxis yAxisId="right" orientation="right" stroke="var(--muted-foreground)" />
                <Tooltip />
                <Area
                  yAxisId="left"
                  type="monotone"
                  dataKey="students"
                  stroke="var(--primary)"
                  fillOpacity={1}
                  fill="url(#colorStudents)"
                  strokeWidth={2}
                />
                <Area
                  yAxisId="right"
                  type="monotone"
                  dataKey="attention"
                  stroke="var(--secondary)"
                  fillOpacity={1}
                  fill="url(#colorAttentionInst)"
                  strokeWidth={2}
                />
              </AreaChart>
            </ResponsiveContainer>
            </div>
            <details className="mt-4 text-sm">
              <summary className="cursor-pointer font-medium">Ver datos del gráfico en tabla</summary>
              <div className="mt-2 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <caption className="sr-only">Evolución institucional por mes</caption>
                  <thead>
                    <tr className="border-b">
                      <th scope="col" className="py-2 pr-4">Mes</th>
                      <th scope="col" className="py-2 pr-4">Estudiantes</th>
                      <th scope="col" className="py-2 pr-4">Atención observable (%)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {institutionalTrend.map((row) => (
                      <tr key={row.month} className="border-b border-border/60">
                        <th scope="row" className="py-2 pr-4 font-normal">{row.month}</th>
                        <td className="py-2 pr-4">{row.students}</td>
                        <td className="py-2 pr-4">{row.attention}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </details>
            </>
            )}
          </div>
        </TabsContent>

        <TabsContent value="prediction" className="space-y-6">
          <div className="border border-destructive/20 bg-destructive/10 text-foreground rounded-xl p-8 mb-8">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-destructive/10 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                <AlertTriangle className="w-8 h-8 text-destructive" />
              </div>
              <div>
                <h2 className="text-2xl mb-2">Análisis exploratorio de desvinculación estudiantil</h2>
                <p className="text-muted-foreground">
                  Estimación heurística experimental a partir de evidencia observable, actividad y rendimiento. No es una
                  predicción validada ni un diagnóstico: solo ordena casos para revisión humana antes de cualquier acción.
                </p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-card rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-destructive/10 rounded-lg flex items-center justify-center">
                  <UserX className="w-6 h-6 text-destructive" />
                </div>
              </div>
              <div className="text-3xl text-destructive mb-1">
                {dropoutPrediction.filter((item) => item.riskLevel === "critical").length}
              </div>
              <div className="text-sm text-muted-foreground mb-3">Casos con prioridad de revisión crítica</div>
              <Button size="sm" variant={levelFilter === "critical" ? "default" : "outline"} className="w-full" aria-pressed={levelFilter === "critical"} onClick={() => setLevelFilter(levelFilter === "critical" ? "all" : "critical")}>
                {levelFilter === "critical" ? "Mostrar todos los casos" : "Ver solo estos casos"}
              </Button>
            </div>

            <div className="bg-card rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-warning/10 rounded-lg flex items-center justify-center">
                  <AlertTriangle className="w-6 h-6 text-warning" />
                </div>
              </div>
              <div className="text-3xl text-warning mb-1">
                {dropoutPrediction.filter((item) => item.riskLevel === "high").length}
              </div>
              <div className="text-sm text-muted-foreground mb-3">Prioridad de revisión alta</div>
              <Button size="sm" variant={levelFilter === "high" ? "default" : "outline"} className="w-full" aria-pressed={levelFilter === "high"} onClick={() => setLevelFilter(levelFilter === "high" ? "all" : "high")}>
                {levelFilter === "high" ? "Mostrar todos los casos" : "Ver solo estos casos"}
              </Button>
            </div>

            <div className="bg-card rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 bg-warning/10 rounded-lg flex items-center justify-center">
                  <Target className="w-6 h-6 text-warning" />
                </div>
              </div>
              <div className="text-3xl text-warning mb-1">
                {dropoutPrediction.filter((item) => item.riskLevel === "medium").length}
              </div>
              <div className="text-sm text-muted-foreground mb-3">Prioridad de revisión media</div>
              <Button size="sm" variant={levelFilter === "medium" ? "default" : "outline"} className="w-full" aria-pressed={levelFilter === "medium"} onClick={() => setLevelFilter(levelFilter === "medium" ? "all" : "medium")}>
                {levelFilter === "medium" ? "Mostrar todos los casos" : "Ver solo estos casos"}
              </Button>
            </div>
          </div>

          <div>
            <h3 className="text-lg mb-2">Casos para revisión humana</h3>
            <p className="mb-6 text-sm text-muted-foreground" role="status" aria-live="polite">
              {levelFilter === "all"
                ? `Mostrando ${visibleCases.length} casos.`
                : `Mostrando ${visibleCases.length} casos con ${levelLabels[levelFilter].toLowerCase()}.`}
            </p>
            <div className="space-y-4">
              {visibleCases.map((caseItem) => {
                const styles = getRiskStyles(caseItem.riskLevel);
                return (
                  <div
                    key={caseItem.id}
                    className={`bg-card rounded-xl p-6 shadow-sm border-l-4 ${styles.border}`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                      <div>
                        <h4 className="text-lg mb-1">{caseItem.student}</h4>
                        <p className="text-sm text-muted-foreground">{caseItem.faculty}</p>
                        <span className={`mt-2 inline-block rounded-full px-2 py-0.5 text-xs font-medium ${styles.pill}`}>
                          {levelLabels[caseItem.riskLevel]}
                        </span>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl text-foreground mb-1">{caseItem.riskScore}%</div>
                        <div className="text-xs text-muted-foreground">Indicador heurístico (no validado)</div>
                      </div>
                    </div>

                    <div className="mb-4">
                      <div className="text-sm mb-2">Factores considerados:</div>
                      <ul className="space-y-2">
                        {caseItem.factors.map((factor, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-foreground">
                            <AlertTriangle className="w-4 h-4 text-destructive flex-shrink-0 mt-0.5" aria-hidden="true" />
                            <span>{factor}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-primary/10 rounded-lg p-4 mb-4">
                      <div className="text-sm mb-1">
                        <strong>Sugerencia heurística (requiere revisión):</strong>
                      </div>
                      <p className="text-sm text-primary">{caseItem.recommendation}</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2" aria-label="Acciones de seguimiento (disponibles próximamente)">
                      <Button size="sm" variant="outline" disabled title="Disponible próximamente">
                        Asignar a tutor · próximamente
                      </Button>
                      <Button size="sm" variant="outline" disabled title="Disponible próximamente">
                        Programar reunión · próximamente
                      </Button>
                      <Button size="sm" variant="outline" disabled title="Disponible próximamente">
                        Ver perfil completo · próximamente
                      </Button>
                    </div>
                  </div>
                );
              })}
              {visibleCases.length === 0 && (
                <div className="bg-card rounded-xl p-6 text-sm text-muted-foreground">
                  No hay casos que requieran revisión con los criterios actuales.
                </div>
              )}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="research" className="space-y-6">
          <div className="bg-card rounded-xl shadow-sm overflow-hidden">
            <div className="p-6 border-b">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg mb-1">Solicitudes de acceso a datos</h3>
                  <p className="text-sm text-muted-foreground">
                    Gestión de permisos para proyectos de investigación
                  </p>
                </div>
                <Badge className="bg-primary">{researchPermissions.length} solicitudes</Badge>
              </div>
            </div>

            <div className="divide-y">
              {researchPermissions.map((request) => (
                <div key={request.id} className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h4 className="mb-1">{request.project}</h4>
                      <p className="text-sm text-muted-foreground mb-2">
                        {request.researcher} - {request.institution}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Solicitado: {request.date || request.requested_at || "Sin fecha"}
                      </p>
                    </div>
                    {getStatusBadge(request.status)}
                  </div>

                  <div className="grid md:grid-cols-2 gap-4 mb-4">
                    <div className="bg-muted rounded-lg p-4">
                      <div className="text-sm mb-1 text-muted-foreground">Datos solicitados:</div>
                      <div className="text-sm">{request.data_requested}</div>
                    </div>
                    <div className="bg-muted rounded-lg p-4">
                      <div className="text-sm mb-1 text-muted-foreground">Aprobación ética:</div>
                      <div className="flex items-center gap-2">
                        {request.ethics_approval ? (
                          <>
                            <Badge className="bg-success text-[var(--success-foreground)]">Aprobado</Badge>
                            <span className="text-sm">Comité de ética</span>
                          </>
                        ) : (
                          <>
                            <Badge variant="destructive">Pendiente</Badge>
                            <span className="text-sm">Sin aprobación</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  {request.status === "pending" && (
                    <div className="flex flex-wrap items-center gap-2">
                      <Button size="sm" className="bg-success text-[var(--success-foreground)] hover:bg-success/90" onClick={() => onUpdateResearchStatus(request.id, "approved")}>
                        Aprobar
                      </Button>
                      <Button size="sm" variant="destructive" onClick={() => onUpdateResearchStatus(request.id, "rejected")}>
                        Rechazar
                      </Button>
                      <Button size="sm" variant="outline" disabled title="Disponible próximamente">
                        Solicitar más información · próximamente
                      </Button>
                    </div>
                  )}
                </div>
              ))}
              {researchPermissions.length === 0 && (
                <div className="p-6 text-sm text-muted-foreground">No hay solicitudes de investigación.</div>
              )}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="privacy" className="space-y-6">
          <div className="bg-primary text-primary-foreground rounded-xl p-8 mb-8">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-primary-foreground/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                <Shield className="w-8 h-8 text-primary-foreground" />
              </div>
              <div>
                <h2 className="text-2xl mb-2">Configuración de políticas de privacidad</h2>
                <p className="text-primary-foreground/80">
                  Administra los parámetros institucionales de privacidad configurados en la plataforma
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {privacyPolicies.map((policy) => (
              <div key={policy.id} className="bg-card rounded-xl p-6 shadow-sm">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h4 className="mb-2">{policy.name}</h4>
                    <p className="text-sm text-muted-foreground">{policy.description}</p>
                  </div>
                  <Settings className="w-5 h-5 text-muted-foreground flex-shrink-0 ml-4" aria-hidden="true" />
                </div>

                <div className="flex flex-col md:flex-row md:items-end gap-4">
                  <div className="flex-1">
                    <div id={`policy-label-${policy.id}`} className="text-sm text-muted-foreground mb-2">Configuración actual:</div>
                    <Select value={resolvePolicyValue(policy)} onValueChange={(value) => handlePolicyChange(policy, value)}>
                      <SelectTrigger aria-labelledby={`policy-label-${policy.id}`}>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {policy.options.map((option) => (
                          <SelectItem key={option} value={option}>
                            {option}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <Button size="sm" variant="outline" className="md:mb-1" onClick={() => onUpdatePolicy(policy.id, resolvePolicyValue(policy))}>
                    Guardar cambios
                  </Button>
                </div>
              </div>
            ))}
            {privacyPolicies.length === 0 && (
              <div className="bg-card rounded-xl p-6 text-sm text-muted-foreground">
                No hay políticas configuradas.
              </div>
            )}
          </div>

          <div className="bg-warning/10 border border-warning/20 rounded-xl p-6">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-warning flex-shrink-0 mt-0.5" />
              <div>
                <div className="mb-1 font-semibold text-foreground">Aviso importante</div>
                <p className="text-sm text-foreground">
                  Los cambios en las políticas de privacidad afectan a todos los usuarios. Verifica con el
                  área legal qué normativa resulta aplicable antes de modificar configuraciones críticas.
                </p>
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </section>
  );
}
