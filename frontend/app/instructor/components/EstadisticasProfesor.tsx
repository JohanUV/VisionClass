"use client";

import { EvidenceNotice } from "@/app/components/shared/EvidenceNotice";
import { useEffect, useMemo, useState } from "react";
import { Users, Eye, BookOpen, ClipboardCheck } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { apiFetch } from "../../lib/api";
import { useAuth } from "../../context/AuthContext";
import type { CourseApi, EnrollmentApi, QuizAttemptApi, SessionApi } from "../../lib/api-types";

const COLORS = ["var(--success)", "var(--primary)", "var(--warning)", "var(--destructive)"];

const avg = (values: number[]) => {
  if (!values.length) return 0;
  const sum = values.reduce((acc, val) => acc + val, 0);
  return Math.round(sum / values.length);
};

// Promedio solo sobre valores registrados; null = sin evidencia observable (no se trata como 0 %).
const avgObserved = (values: Array<number | null | undefined>) => {
  const observed = values.filter((value): value is number => typeof value === "number" && !Number.isNaN(value) && value > 0);
  return observed.length ? avg(observed) : null;
};

const formatAttention = (value: number | null) => (value === null ? "No observable" : `${value}%`);

const normalizeNumber = (value: number | null | undefined) => {
  if (typeof value !== "number" || Number.isNaN(value)) return 0;
  return value;
};

const formatWeek = (date: Date) => {
  const week = Math.ceil((date.getDate() + 6 - date.getDay()) / 7);
  return `S${week}`;
};

export function EstadisticasProfesor() {
  const { token } = useAuth();
  const [courses, setCourses] = useState<CourseApi[]>([]);
  const [enrollments, setEnrollments] = useState<EnrollmentApi[]>([]);
  const [sessions, setSessions] = useState<SessionApi[]>([]);
  const [quizAttempts, setQuizAttempts] = useState<QuizAttemptApi[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      if (!token) return;
      setLoading(true);
      setError(null);
      try {
        const [courseData, enrollmentData, sessionData, quizData] = await Promise.all([
          apiFetch<CourseApi[]>("/api/courses/", {}, token),
          apiFetch<EnrollmentApi[]>("/api/enrollments/", {}, token),
          apiFetch<SessionApi[]>("/api/sessions/", {}, token),
          apiFetch<QuizAttemptApi[]>("/api/quiz-attempts/", {}, token),
        ]);
        setCourses(courseData || []);
        setEnrollments(enrollmentData || []);
        setSessions(sessionData || []);
        setQuizAttempts(quizData || []);
      } catch (err) {
        const msg = err instanceof Error ? err.message : "No se pudieron cargar las estadísticas";
        setError(msg);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [token]);

  const courseStats = useMemo(() => {
    return courses.map((course) => {
      const courseEnrollments = enrollments.filter((enroll) => enroll.course.id === course.id);
      const attentionValues = courseEnrollments.map(
        (enroll) => enroll.enrollment_data.attention_avg ?? enroll.enrollment_data.attention_last
      );
      const completionValues = courseEnrollments.map((enroll) =>
        normalizeNumber(enroll.enrollment_data.progress)
      );
      const courseQuizScores = quizAttempts
        .filter((attempt) => attempt.session.course.id === course.id)
        .map((attempt) => normalizeNumber(attempt.score ?? 0));
      return {
        course: course.title,
        students: courseEnrollments.length,
        avgAttention: avgObserved(attentionValues),
        completion: avg(completionValues),
        avgGrade: avg(courseQuizScores) || 0,
      };
    });
  }, [courses, enrollments, quizAttempts]);

  const overallStats = useMemo(() => {
    const attentionValues = enrollments.map(
      (enroll) => enroll.enrollment_data.attention_avg ?? enroll.enrollment_data.attention_last
    );
    const completionValues = enrollments.map((enroll) =>
      normalizeNumber(enroll.enrollment_data.progress)
    );
    const gradeValues = quizAttempts.map((attempt) => normalizeNumber(attempt.score ?? 0));
    return {
      students: enrollments.length,
      avgAttention: avgObserved(attentionValues),
      avgCompletion: avg(completionValues),
      avgGrade: avg(gradeValues),
    };
  }, [enrollments, quizAttempts]);

  const attentionTrend = useMemo(() => {
    const grouped = new Map<string, number[]>();
    sessions.forEach((session) => {
      if (!session.created_at) return;
      const value = normalizeNumber(
        session.mean_attention ??
          session.attention_score ??
          session.last_score
      );
      if (!value) return;
      const date = new Date(session.created_at);
      const key = formatWeek(date);
      if (!grouped.has(key)) grouped.set(key, []);
      grouped.get(key)?.push(value);
    });
    if (!grouped.size) {
      enrollments.forEach((enroll) => {
        const timestamp =
          enroll.enrollment_data.attention_updated_at ||
          enroll.enrollment_data.last_attention_at ||
          enroll.enrollment_data.last_update_at;
        if (!timestamp) return;
        const value = normalizeNumber(
          enroll.enrollment_data.attention_avg ??
            enroll.enrollment_data.attention_last
        );
        if (!value) return;
        const date = new Date(timestamp);
        const key = formatWeek(date);
        if (!grouped.has(key)) grouped.set(key, []);
        grouped.get(key)?.push(value);
      });
    }
    return Array.from(grouped.entries())
      .map(([week, values]) => ({
        week,
        attention: avg(values),
      }))
      .sort((a, b) => a.week.localeCompare(b.week));
  }, [sessions, enrollments]);

  const attentionDistribution = useMemo(() => {
    const buckets = { excelente: 0, bueno: 0, regular: 0, bajo: 0 };
      enrollments.forEach((enroll) => {
      const value = normalizeNumber(
        enroll.enrollment_data.attention_avg ??
          enroll.enrollment_data.attention_last
      );
      if (!value) return;
      if (value >= 90) buckets.excelente += 1;
      else if (value >= 80) buckets.bueno += 1;
      else if (value >= 70) buckets.regular += 1;
      else buckets.bajo += 1;
    });
    return [
      { name: "Indicador 90–100 %", value: buckets.excelente },
      { name: "Indicador 80–89 %", value: buckets.bueno },
      { name: "Indicador 70–79 %", value: buckets.regular },
      { name: "Indicador < 70 %", value: buckets.bajo },
    ];
  }, [enrollments]);

  const attentionByCourse = useMemo(() => {
    return courseStats
      .filter((course) => course.avgAttention !== null)
      .map((course) => ({
        course: course.course,
        attention: course.avgAttention as number,
      }));
  }, [courseStats]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h2 className="text-2xl mb-2">Evidencia observable y rendimiento por curso</h2>
        <p className="text-muted-foreground">
          Rendimiento académico y evidencia observable agregada de tus cursos.
        </p>
        <EvidenceNotice className="mt-4" />
      </div>

      {error && (
        <div role="alert" className="mb-6 rounded-lg border border-destructive/20 bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {error}
        </div>
      )}
      {loading && <p role="status" className="mb-6 text-sm text-muted-foreground">Cargando estadísticas…</p>}

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          { label: "Estudiantes inscritos", value: String(overallStats.students), icon: Users, tone: "bg-primary/10 text-primary" },
          { label: "Atención observable (indicador)", value: formatAttention(overallStats.avgAttention), icon: Eye, tone: "bg-success/10 text-success" },
          { label: "Progreso promedio", value: `${overallStats.avgCompletion}%`, icon: BookOpen, tone: "bg-primary/10 text-primary" },
          { label: "Calificación promedio", value: overallStats.avgGrade ? String(overallStats.avgGrade) : "Sin evaluaciones", icon: ClipboardCheck, tone: "bg-warning/10 text-warning" },
        ].map(({ label, value, icon: Icon, tone }) => (
          <div key={label} className="bg-card rounded-xl p-6 shadow-sm">
            <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-lg ${tone}`}>
              <Icon className="h-6 w-6" aria-hidden="true" />
            </div>
            <div className="text-2xl mb-1">{value}</div>
            <div className="text-sm text-muted-foreground">{label}</div>
          </div>
        ))}
      </div>

      <div className="bg-card rounded-xl shadow-sm mb-8 overflow-hidden">
        <div className="p-6 border-b border-border">
          <h3 className="text-xl">Rendimiento por curso</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            &quot;No observable&quot; indica que no hay sesiones con señal suficiente; no equivale a 0 %.
          </p>
        </div>
        <div className="overflow-x-auto" role="region" aria-label="Tabla de rendimiento por curso" tabIndex={0}>
          <table className="w-full min-w-[640px]">
            <thead className="bg-muted border-b border-border">
              <tr>
                <th scope="col" className="text-left py-4 px-6">Curso</th>
                <th scope="col" className="text-left py-4 px-6">Estudiantes</th>
                <th scope="col" className="text-left py-4 px-6">Atención observable</th>
                <th scope="col" className="text-left py-4 px-6">Progreso</th>
                <th scope="col" className="text-left py-4 px-6">Calificación</th>
              </tr>
            </thead>
            <tbody>
              {courseStats.map((stat, index) => (
                <tr key={index} className="border-b border-border hover:bg-muted">
                  <th scope="row" className="py-4 px-6 text-left font-normal">{stat.course}</th>
                  <td className="py-4 px-6">{stat.students}</td>
                  <td className="py-4 px-6">{formatAttention(stat.avgAttention)}</td>
                  <td className="py-4 px-6">{stat.completion}%</td>
                  <td className="py-4 px-6">{stat.avgGrade || "Sin evaluaciones"}</td>
                </tr>
              ))}
              {!courseStats.length && !loading && (
                <tr>
                  <td className="py-6 px-6 text-sm text-muted-foreground" colSpan={5}>
                    No hay cursos con estudiantes inscritos.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <div className="bg-card rounded-xl p-6 shadow-sm">
          <h3 className="text-xl mb-2">Tendencia semanal del indicador de atención</h3>
          {attentionTrend.length ? (
            <>
              <div aria-hidden="true">
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={attentionTrend}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                    <XAxis dataKey="week" stroke="var(--muted-foreground)" />
                    <YAxis stroke="var(--muted-foreground)" />
                    <Tooltip />
                    <Line type="monotone" dataKey="attention" stroke="var(--primary)" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <ul className="sr-only">
                {attentionTrend.map((point) => (
                  <li key={point.week}>Semana {point.week}: {point.attention}%</li>
                ))}
              </ul>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">Aún no hay sesiones con señal observable para graficar la tendencia.</p>
          )}
        </div>

        <div className="bg-card rounded-xl p-6 shadow-sm">
          <h3 className="text-xl mb-2">Distribución del indicador por estudiante</h3>
          {attentionDistribution.some((item) => item.value > 0) ? (
            <>
              <div aria-hidden="true">
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie
                      data={attentionDistribution}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                      label
                    >
                      {attentionDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-4">
                {attentionDistribution.map((item, index) => (
                  <li key={index} className="flex items-center gap-2 text-sm">
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index] }} aria-hidden="true" />
                    <span className="text-muted-foreground">
                      {item.name}: {item.value} {item.value === 1 ? "estudiante" : "estudiantes"}
                    </span>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">
              Sin estudiantes con evidencia observable suficiente para mostrar una distribución.
            </p>
          )}
        </div>
      </div>

      <div className="bg-card rounded-xl p-6 shadow-sm">
        <h3 className="text-xl mb-2">Indicador de atención observable por curso</h3>
        {attentionByCourse.length ? (
          <>
            <div aria-hidden="true">
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={attentionByCourse}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                  <XAxis dataKey="course" stroke="var(--muted-foreground)" />
                  <YAxis stroke="var(--muted-foreground)" />
                  <Tooltip />
                  <Bar dataKey="attention" fill="var(--primary)" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <ul className="sr-only">
              {attentionByCourse.map((item) => (
                <li key={item.course}>{item.course}: {item.attention}%</li>
              ))}
            </ul>
          </>
        ) : (
          <p className="text-sm text-muted-foreground">Ningún curso tiene todavía evidencia observable suficiente.</p>
        )}
      </div>
    </div>
  );
}
