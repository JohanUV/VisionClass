"use client";

import { Plus, Search, Trash2, Users } from "lucide-react";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import type { AdminCourse } from "../types";

type Props = {
  courses: AdminCourse[];
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onToggleStatus: (id: number) => void;
  onDelete: (id: number) => void;
  onCreate: () => void;
};

export function AdminCoursesSection({
  courses,
  searchQuery,
  onSearchChange,
  onToggleStatus,
  onDelete,
  onCreate,
}: Props) {
  const filteredCourses = courses.filter((course) => {
    const query = searchQuery.toLowerCase();
    return course.title.toLowerCase().includes(query) || course.instructor.toLowerCase().includes(query);
  });

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl mb-2">Gestión de cursos</h1>
          <p className="text-muted-foreground">Administra el catálogo de cursos</p>
        </div>
        <Button onClick={onCreate}>
          <Plus className="w-4 h-4 mr-2" aria-hidden="true" />
          Nuevo curso
        </Button>
      </div>

      <div className="max-w-md">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" aria-hidden="true" />
          <Input
            type="search"
            aria-label="Buscar cursos por título o docente"
            placeholder="Buscar por curso o docente…"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      <div className="bg-card rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="block w-full md:table">
          <caption className="sr-only">Cursos registrados ({filteredCourses.length})</caption>
          <thead className="hidden bg-muted border-b border-border md:table-header-group">
            <tr>
              <th scope="col" className="text-left py-4 px-6">Curso</th>
              <th scope="col" className="text-left py-4 px-6">Docente</th>
              <th scope="col" className="text-left py-4 px-6">Estudiantes</th>
              <th scope="col" className="text-left py-4 px-6">Estado</th>
              <th scope="col" className="text-right py-4 px-6">Acciones</th>
            </tr>
          </thead>
          <tbody className="block md:table-row-group">
            {filteredCourses.map((course) => (
              <tr key={course.id} className="block border-b border-border p-4 hover:bg-muted/50 md:table-row md:p-0">
                <td className="block py-1 md:table-cell md:py-4 md:px-6">
                  <div>
                    <div className="mb-1">{course.title}</div>
                    <div className="text-sm text-muted-foreground">{course.category}</div>
                  </div>
                </td>
                <td className="block py-1 md:table-cell md:py-4 md:px-6">
                  <span className="text-sm text-muted-foreground"><span className="md:hidden">Docente: </span>{course.instructor}</span>
                </td>
                <td className="block py-1 md:table-cell md:py-4 md:px-6">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-muted-foreground" aria-hidden="true" />
                    {course.students}
                    <span className="text-sm text-muted-foreground md:hidden">estudiantes</span>
                  </div>
                </td>
                <td className="block py-1 md:table-cell md:py-4 md:px-6">
                  <span className="md:hidden text-sm text-muted-foreground">Estado: </span>
                  <button
                    type="button"
                    onClick={() => onToggleStatus(course.id)}
                    aria-label={`Estado: ${course.status === "active" ? "activo" : "inactivo"}. ${course.status === "active" ? "Desactivar" : "Activar"} curso ${course.title}`}
                    title={course.status === "active" ? "Clic para desactivar" : "Clic para activar"}
                    className={`px-3 py-1 rounded-full text-sm ${
                      course.status === "active" ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive"
                    }`}
                  >
                    {course.status === "active" ? "Activo" : "Inactivo"}
                  </button>
                </td>
                <td className="block py-1 md:table-cell md:py-4 md:px-6">
                  <div className="flex items-center gap-2 md:justify-end">
                    <button
                      type="button"
                      onClick={() => onDelete(course.id)}
                      aria-label={`Eliminar curso ${course.title}`}
                      className="p-2 hover:bg-destructive/10 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4 text-destructive" aria-hidden="true" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filteredCourses.length === 0 && (
              <tr className="block md:table-row">
                <td colSpan={5} className="block py-6 px-6 text-center text-sm text-muted-foreground md:table-cell">
                  No hay cursos que coincidan con la búsqueda.
                </td>
              </tr>
            )}
          </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
