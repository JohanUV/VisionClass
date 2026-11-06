"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";
import { AdminNavbar } from "./components/AdminNavbar";
import { AdminPanelOverview } from "./components/AdminPanelOverview";
import { AdminUsersSection } from "./components/AdminUsersSection";
import { AdminCoursesSection } from "./components/AdminCoursesSection";
import { AdminAnalyticsSection } from "./components/AdminAnalyticsSection";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../ui/alert-dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { apiFetch } from "../lib/api";
import type {
  AdminAnalyticsData,
  AdminCourse,
  AdminUser,
  AdminView,
  PrivacyPolicySetting,
  ResearchPermission,
} from "./types";

export default function AdminPage() {
  const { token } = useAuth();
  const router = useRouter();
  const [currentView, setCurrentView] = useState<AdminView>("inicio");
  const [searchQuery, setSearchQuery] = useState("");
  const [createOpen, setCreateOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [activeUser, setActiveUser] = useState<AdminUser | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [notice, setNotice] = useState<{ kind: "success" | "error"; text: string } | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [courseCreateOpen, setCourseCreateOpen] = useState(false);
  const [courseForm, setCourseForm] = useState({ title: "", category: "General", instructorEmail: "" });
  const [courseFormError, setCourseFormError] = useState<string | null>(null);
  const [courseToDelete, setCourseToDelete] = useState<AdminCourse | null>(null);

  const reportError = (fallback: string, err: unknown) => {
    setNotice({ kind: "error", text: err instanceof Error && err.message ? err.message : fallback });
  };
  const reportSuccess = (text: string) => setNotice({ kind: "success", text });
  const [createForm, setCreateForm] = useState({
    name: "",
    email: "",
    role: "estudiante" as AdminUser["role"],
    status: "active" as AdminUser["status"],
    password: "",
  });
  const [editForm, setEditForm] = useState({
    name: "",
    email: "",
    role: "estudiante" as AdminUser["role"],
    status: "active" as AdminUser["status"],
    password: "",
  });
  const [overview, setOverview] = useState({
    totalUsers: 0,
    totalStudents: 0,
    totalProfessors: 0,
    totalCourses: 0,
    activeCourses: 0,
    totalEnrollments: 0,
  });

  const [users, setUsers] = useState<AdminUser[]>([]);
  const [courses, setCourses] = useState<AdminCourse[]>([]);
  const [analyticsData, setAnalyticsData] = useState<AdminAnalyticsData>({
    faculty_metrics: [],
    institutional_trend: [],
    dropout_prediction: [],
    research_permissions: [],
    privacy_policies: [],
  });

  useEffect(() => {
    if (!token) {
      router.push("/login");
    }
  }, [token, router]);

  const loadOverview = async (accessToken: string) => {
    const data = await apiFetch<{
      total_users: number;
      total_students: number;
      total_professors: number;
      total_courses: number;
      active_courses: number;
      total_enrollments: number;
    }>("/api/admin/overview/", {}, accessToken);
    setOverview({
      totalUsers: data.total_users,
      totalStudents: data.total_students,
      totalProfessors: data.total_professors,
      totalCourses: data.total_courses,
      activeCourses: data.active_courses,
      totalEnrollments: data.total_enrollments,
    });
  };

  const loadUsers = async (accessToken: string, query = "") => {
    const q = query ? `?search=${encodeURIComponent(query)}` : "";
    const data = await apiFetch<AdminUser[]>(`/api/admin/users/${q}`, {}, accessToken);
    setUsers(data);
  };

  const loadCourses = async (accessToken: string, query = "") => {
    const q = query ? `?search=${encodeURIComponent(query)}` : "";
    const data = await apiFetch<AdminCourse[]>(`/api/admin/courses/${q}`, {}, accessToken);
    setCourses(data);
  };

  const loadAnalytics = async (accessToken: string) => {
    const data = await apiFetch<AdminAnalyticsData>("/api/admin/analytics/", {}, accessToken);
    setAnalyticsData(data);
  };

  useEffect(() => {
    if (!token) return;
    const run = async () => {
      setLoadError(null);
      try {
        await Promise.all([loadOverview(token), loadUsers(token), loadCourses(token), loadAnalytics(token)]);
      } catch (err) {
        setLoadError(
          err instanceof Error && err.message
            ? `No se pudo cargar toda la información del panel: ${err.message}`
            : "No se pudo cargar toda la información del panel."
        );
      }
    };
    run();
  }, [token]);

  useEffect(() => {
    if (!token) return;
    const runSearch = async () => {
      try {
        if (currentView === "usuarios") {
          await loadUsers(token, searchQuery);
        }
        if (currentView === "cursos") {
          await loadCourses(token, searchQuery);
        }
      } catch (err) {
        reportError("No se pudo actualizar la búsqueda.", err);
      }
    };
    runSearch();
  }, [currentView, searchQuery, token]);

  const deleteUser = async () => {
    if (!token || !activeUser) return;
    try {
      await apiFetch(`/api/admin/users/${activeUser.id}/`, { method: "DELETE" }, token);
      setUsers((prev) => prev.filter((u) => u.id !== activeUser.id));
      loadOverview(token);
      setDeleteOpen(false);
      reportSuccess(`Usuario ${activeUser.name || activeUser.email} eliminado.`);
      setActiveUser(null);
    } catch (err) {
      setDeleteOpen(false);
      reportError("No se pudo eliminar el usuario.", err);
    }
  };

  const requestCourseDelete = (id: number) => {
    const target = courses.find((course) => course.id === id) || null;
    setCourseToDelete(target);
  };

  const confirmCourseDelete = () => {
    if (!token || !courseToDelete) return;
    const target = courseToDelete;
    setCourseToDelete(null);
    apiFetch(`/api/admin/courses/${target.id}/`, { method: "DELETE" }, token)
      .then(() => setCourses((prev) => prev.filter((c) => c.id !== target.id)))
      .then(() => {
        reportSuccess(`Curso "${target.title}" eliminado.`);
        return loadOverview(token);
      })
      .catch((err) => reportError("No se pudo eliminar el curso.", err));
  };

  const toggleUserStatus = (id: number) => {
    if (!token) return;
    const target = users.find((user) => user.id === id);
    if (!target) return;
    const nextStatus = target.status === "active" ? "inactive" : "active";
    apiFetch<AdminUser>(`/api/admin/users/${id}/`, {
      method: "PATCH",
      body: JSON.stringify({ status: nextStatus }),
    }, token)
      .then((updated) =>
        setUsers((prev) => prev.map((user) => (user.id === id ? { ...user, ...updated } : user)))
      )
      .then(() => {
        reportSuccess(`Usuario ${nextStatus === "active" ? "activado" : "desactivado"}.`);
        return loadOverview(token);
      })
      .catch((err) => reportError("No se pudo actualizar el estado del usuario.", err));
  };

  const toggleCourseStatus = (id: number) => {
    if (!token) return;
    const target = courses.find((course) => course.id === id);
    if (!target) return;
    const nextStatus = target.status === "active" ? "inactive" : "active";
    apiFetch<AdminCourse>(`/api/admin/courses/${id}/`, {
      method: "PATCH",
      body: JSON.stringify({ status: nextStatus }),
    }, token)
      .then((updated) =>
        setCourses((prev) => prev.map((course) => (course.id === id ? { ...course, ...updated } : course)))
      )
      .then(() => {
        reportSuccess(`Curso ${nextStatus === "active" ? "activado" : "desactivado"}.`);
        return loadOverview(token);
      })
      .catch((err) => reportError("No se pudo actualizar el estado del curso.", err));
  };

  const openCreateModal = () => {
    setFormError(null);
    setCreateForm({
      name: "",
      email: "",
      role: "estudiante",
      status: "active",
      password: "",
    });
    setCreateOpen(true);
  };

  const openEditModal = (user: AdminUser) => {
    setFormError(null);
    setActiveUser(user);
    setEditForm({
      name: user.name || "",
      email: user.email || "",
      role: user.role,
      status: user.status,
      password: "",
    });
    setEditOpen(true);
  };

  const openDeleteModal = (user: AdminUser) => {
    setActiveUser(user);
    setDeleteOpen(true);
  };

  const handleCreateSubmit = async () => {
    if (!token) return;
    if (!createForm.name.trim() || !createForm.email.trim() || !createForm.password.trim()) {
      setFormError("Nombre, correo y contraseña son obligatorios.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(createForm.email.trim())) {
      setFormError("Ingresa un correo electrónico válido.");
      return;
    }
    if (createForm.password.length < 8) {
      setFormError("La contraseña debe tener al menos 8 caracteres.");
      return;
    }
    try {
      const created = await apiFetch<AdminUser>(
        "/api/admin/users/",
        {
          method: "POST",
          body: JSON.stringify({
            name: createForm.name.trim(),
            email: createForm.email.trim(),
            role: createForm.role,
            status: createForm.status,
            password: createForm.password,
          }),
        },
        token
      );
      setUsers((prev) => [created, ...prev]);
      loadOverview(token);
      setCreateOpen(false);
      reportSuccess("Usuario creado.");
    } catch (err) {
      setFormError(err instanceof Error && err.message ? err.message : "No se pudo crear el usuario.");
    }
  };

  const handleEditSubmit = async () => {
    if (!token || !activeUser) return;
    if (!editForm.name.trim() || !editForm.email.trim()) {
      setFormError("Nombre y correo son obligatorios.");
      return;
    }
    const payload: Record<string, unknown> = {
      name: editForm.name.trim(),
      email: editForm.email.trim(),
      role: editForm.role,
      status: editForm.status,
    };
    if (editForm.password.trim()) {
      payload.password = editForm.password;
    }
    try {
      const updated = await apiFetch<AdminUser>(
        `/api/admin/users/${activeUser.id}/`,
        {
          method: "PATCH",
          body: JSON.stringify(payload),
        },
        token
      );
      setUsers((prev) => prev.map((item) => (item.id === activeUser.id ? { ...item, ...updated } : item)));
      setEditOpen(false);
      setActiveUser(null);
      reportSuccess("Cambios del usuario guardados.");
    } catch (err) {
      setFormError(err instanceof Error && err.message ? err.message : "No se pudo actualizar el usuario.");
    }
  };

  const handleCreateCourse = () => {
    setCourseFormError(null);
    setCourseForm({ title: "", category: "General", instructorEmail: "" });
    setCourseCreateOpen(true);
  };

  const submitCreateCourse = async () => {
    if (!token) return;
    const title = courseForm.title.trim();
    const category = courseForm.category.trim() || "General";
    const instructorEmail = courseForm.instructorEmail.trim();
    if (!title) {
      setCourseFormError("El título del curso es obligatorio.");
      return;
    }
    if (instructorEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(instructorEmail)) {
      setCourseFormError("Ingresa un correo de docente válido o deja el campo vacío.");
      return;
    }
    try {
      const created = await apiFetch<AdminCourse>(
        "/api/admin/courses/",
        {
          method: "POST",
          body: JSON.stringify({
            title,
            category,
            status: "active",
            instructor_email: instructorEmail || undefined,
          }),
        },
        token
      );
      setCourses((prev) => [created, ...prev]);
      loadOverview(token);
      setCourseCreateOpen(false);
      reportSuccess(`Curso "${title}" creado.`);
    } catch (err) {
      setCourseFormError(err instanceof Error && err.message ? err.message : "No se pudo crear el curso.");
    }
  };

  const handleUpdatePolicy = async (id: number, value: string) => {
    if (!token) return;
    try {
      const updated = await apiFetch<PrivacyPolicySetting>(`/api/admin/privacy-policies/${id}/`, {
        method: "PATCH",
        body: JSON.stringify({ current_value: value }),
      }, token);
      setAnalyticsData((prev) => ({
        ...prev,
        privacy_policies: prev.privacy_policies.map((policy) =>
          policy.id === id ? { ...policy, ...updated } : policy
        ),
      }));
      reportSuccess("Política de privacidad actualizada.");
    } catch (err) {
      reportError("No se pudo actualizar la política.", err);
    }
  };

  const handleUpdateResearchStatus = async (id: number, statusValue: "pending" | "approved" | "rejected") => {
    if (!token) return;
    try {
      const updated = await apiFetch<ResearchPermission>(`/api/admin/research-permissions/${id}/`, {
        method: "PATCH",
        body: JSON.stringify({ status: statusValue }),
      }, token);
      setAnalyticsData((prev) => ({
        ...prev,
        research_permissions: prev.research_permissions.map((item) =>
          item.id === id ? { ...item, ...updated } : item
        ),
      }));
      reportSuccess(statusValue === "approved" ? "Solicitud aprobada." : "Solicitud rechazada.");
    } catch (err) {
      reportError("No se pudo actualizar la solicitud.", err);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <AdminNavbar currentView={currentView} onViewChange={(view) => { setNotice(null); setSearchQuery(""); setCurrentView(view); }} />

      <main id="contenido-principal" tabIndex={-1} className="max-w-6xl mx-auto px-4 lg:px-2 py-6 space-y-8 focus:outline-none">
        {loadError && (
          <div role="alert" className="rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
            {loadError}
          </div>
        )}
        <div aria-live="polite" role="status">
          {notice && (
            <div
              className={`flex items-start justify-between gap-3 rounded-lg border px-4 py-3 text-sm ${
                notice.kind === "success"
                  ? "border-success/30 bg-success/10 text-foreground"
                  : "border-destructive/30 bg-destructive/10 text-destructive"
              }`}
            >
              <p>
                <span className="font-semibold">{notice.kind === "success" ? "Listo: " : "Error: "}</span>
                {notice.text}
              </p>
              <button type="button" className="text-xs underline" onClick={() => setNotice(null)}>
                Cerrar aviso
              </button>
            </div>
          )}
        </div>
        {currentView === "inicio" && (
          <AdminPanelOverview
            totalUsers={overview.totalUsers}
            totalStudents={overview.totalStudents}
            totalProfessors={overview.totalProfessors}
            totalCourses={overview.totalCourses}
            activeCourses={overview.activeCourses}
            totalEnrollments={overview.totalEnrollments}
          />
        )}

        {currentView === "usuarios" && (
          <AdminUsersSection
            users={users}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onToggleStatus={toggleUserStatus}
            onDeleteRequest={openDeleteModal}
            onCreateRequest={openCreateModal}
            onEditRequest={openEditModal}
          />
        )}

        {currentView === "cursos" && (
          <AdminCoursesSection
            courses={courses}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onToggleStatus={toggleCourseStatus}
            onDelete={requestCourseDelete}
            onCreate={handleCreateCourse}
          />
        )}

        {currentView === "analytics" && (
          <AdminAnalyticsSection
            data={analyticsData}
            onUpdatePolicy={handleUpdatePolicy}
            onUpdateResearchStatus={handleUpdateResearchStatus}
          />
        )}
      </main>

      <Dialog open={createOpen} onOpenChange={setCreateOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Crear nuevo usuario</DialogTitle>
            <DialogDescription>Completa los datos del usuario y asigna su rol.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="create-name">Nombre completo</Label>
              <Input
                id="create-name"
                value={createForm.name}
                onChange={(e) => setCreateForm((prev) => ({ ...prev, name: e.target.value }))}
                placeholder="Nombre y apellido"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="create-email">Correo electrónico</Label>
              <Input
                id="create-email"
                type="email"
                value={createForm.email}
                onChange={(e) => setCreateForm((prev) => ({ ...prev, email: e.target.value }))}
                placeholder="correo@institucion.edu"
              />
            </div>
            <div className="grid gap-2">
              <Label id="create-role-label">Rol</Label>
              <Select
                value={createForm.role}
                onValueChange={(value) =>
                  setCreateForm((prev) => ({ ...prev, role: value as AdminUser["role"] }))
                }
              >
                <SelectTrigger aria-labelledby="create-role-label">
                  <SelectValue placeholder="Selecciona un rol" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="estudiante">Estudiante</SelectItem>
                  <SelectItem value="profesor">Docente</SelectItem>
                  <SelectItem value="investigador">Investigador</SelectItem>
                  <SelectItem value="observador">Observador</SelectItem>
                  <SelectItem value="admin">Administración</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label id="create-status-label">Estado</Label>
              <Select
                value={createForm.status}
                onValueChange={(value) =>
                  setCreateForm((prev) => ({ ...prev, status: value as AdminUser["status"] }))
                }
              >
                <SelectTrigger aria-labelledby="create-status-label">
                  <SelectValue placeholder="Selecciona un estado" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Activo</SelectItem>
                  <SelectItem value="inactive">Inactivo</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="create-password">Contraseña</Label>
              <Input
                id="create-password"
                type="password"
                value={createForm.password}
                onChange={(e) => setCreateForm((prev) => ({ ...prev, password: e.target.value }))}
                placeholder="Mínimo 8 caracteres"
              />
            </div>
            {formError && <p role="alert" className="text-sm text-destructive">{formError}</p>}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setCreateOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={handleCreateSubmit}>Crear usuario</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Editar usuario</DialogTitle>
            <DialogDescription>Actualiza los datos, rol o contraseña del usuario.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="edit-name">Nombre completo</Label>
              <Input
                id="edit-name"
                value={editForm.name}
                onChange={(e) => setEditForm((prev) => ({ ...prev, name: e.target.value }))}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-email">Correo electrónico</Label>
              <Input
                id="edit-email"
                type="email"
                value={editForm.email}
                onChange={(e) => setEditForm((prev) => ({ ...prev, email: e.target.value }))}
              />
            </div>
            <div className="grid gap-2">
              <Label id="edit-role-label">Rol</Label>
              <Select
                value={editForm.role}
                onValueChange={(value) =>
                  setEditForm((prev) => ({ ...prev, role: value as AdminUser["role"] }))
                }
              >
                <SelectTrigger aria-labelledby="edit-role-label">
                  <SelectValue placeholder="Selecciona un rol" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="estudiante">Estudiante</SelectItem>
                  <SelectItem value="profesor">Docente</SelectItem>
                  <SelectItem value="investigador">Investigador</SelectItem>
                  <SelectItem value="observador">Observador</SelectItem>
                  <SelectItem value="admin">Administración</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label id="edit-status-label">Estado</Label>
              <Select
                value={editForm.status}
                onValueChange={(value) =>
                  setEditForm((prev) => ({ ...prev, status: value as AdminUser["status"] }))
                }
              >
                <SelectTrigger aria-labelledby="edit-status-label">
                  <SelectValue placeholder="Selecciona un estado" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Activo</SelectItem>
                  <SelectItem value="inactive">Inactivo</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-password">Nueva contraseña (opcional)</Label>
              <Input
                id="edit-password"
                type="password"
                value={editForm.password}
                onChange={(e) => setEditForm((prev) => ({ ...prev, password: e.target.value }))}
                placeholder="Dejar en blanco para conservar"
              />
            </div>
            {formError && <p role="alert" className="text-sm text-destructive">{formError}</p>}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={handleEditSubmit}>Guardar cambios</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={courseCreateOpen} onOpenChange={setCourseCreateOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Crear curso</DialogTitle>
            <DialogDescription>El curso se crea activo. Puedes asignar un docente por su correo.</DialogDescription>
          </DialogHeader>
          <form
            className="grid gap-4"
            noValidate
            onSubmit={(event) => {
              event.preventDefault();
              void submitCreateCourse();
            }}
          >
            <div className="grid gap-2">
              <Label htmlFor="course-title">Título del curso</Label>
              <Input
                id="course-title"
                value={courseForm.title}
                onChange={(e) => setCourseForm((prev) => ({ ...prev, title: e.target.value }))}
                aria-invalid={Boolean(courseFormError && !courseForm.title.trim())}
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="course-category">Categoría</Label>
              <Input
                id="course-category"
                value={courseForm.category}
                onChange={(e) => setCourseForm((prev) => ({ ...prev, category: e.target.value }))}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="course-instructor">Correo del docente (opcional)</Label>
              <Input
                id="course-instructor"
                type="email"
                value={courseForm.instructorEmail}
                onChange={(e) => setCourseForm((prev) => ({ ...prev, instructorEmail: e.target.value }))}
                placeholder="docente@institucion.edu"
              />
            </div>
            {courseFormError && <p role="alert" className="text-sm text-destructive">{courseFormError}</p>}
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setCourseCreateOpen(false)}>
                Cancelar
              </Button>
              <Button type="submit">Crear curso</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <AlertDialog open={courseToDelete !== null} onOpenChange={(open) => { if (!open) setCourseToDelete(null); }}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Eliminar curso</AlertDialogTitle>
            <AlertDialogDescription>
              Se eliminará el curso &quot;{courseToDelete?.title}&quot; con sus módulos, lecciones e inscripciones. Esta
              acción no se puede deshacer. Si solo quieres ocultarlo, desactívalo en su lugar.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={confirmCourseDelete}>Eliminar curso</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Eliminar usuario</AlertDialogTitle>
            <AlertDialogDescription>
              Esta acción eliminará al usuario {activeUser?.name || activeUser?.email || "seleccionado"}. No se puede deshacer.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={deleteUser}>Eliminar usuario</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
