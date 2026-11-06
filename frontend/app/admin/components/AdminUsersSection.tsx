"use client";

import { Edit, Plus, Search, Trash2 } from "lucide-react";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";
import type { AdminUser } from "../types";

type Props = {
  users: AdminUser[];
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onToggleStatus: (id: number) => void;
  onDeleteRequest: (user: AdminUser) => void;
  onCreateRequest: () => void;
  onEditRequest: (user: AdminUser) => void;
};

export function AdminUsersSection({
  users,
  searchQuery,
  onSearchChange,
  onToggleStatus,
  onDeleteRequest,
  onCreateRequest,
  onEditRequest,
}: Props) {
  const filteredUsers = users.filter((user) => {
    const query = searchQuery.toLowerCase();
    return user.name.toLowerCase().includes(query) || user.email.toLowerCase().includes(query);
  });

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl mb-2">Gestión de usuarios</h1>
          <p className="text-muted-foreground">Administra usuarios y roles</p>
        </div>
        <Button onClick={onCreateRequest}>
          <Plus className="w-4 h-4 mr-2" aria-hidden="true" />
          Nuevo usuario
        </Button>
      </div>

      <div className="max-w-md">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" aria-hidden="true" />
          <Input
            type="search"
            aria-label="Buscar usuarios por nombre o correo"
            placeholder="Buscar por nombre o correo…"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      <div className="bg-card rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="block w-full md:table">
          <caption className="sr-only">Usuarios registrados ({filteredUsers.length})</caption>
          <thead className="hidden bg-muted border-b border-border md:table-header-group">
            <tr>
              <th scope="col" className="text-left py-4 px-6">Usuario</th>
              <th scope="col" className="text-left py-4 px-6">Rol</th>
              <th scope="col" className="text-left py-4 px-6">Cursos</th>
              <th scope="col" className="text-left py-4 px-6">Estado</th>
              <th scope="col" className="text-right py-4 px-6">Acciones</th>
            </tr>
          </thead>
          <tbody className="block md:table-row-group">
            {filteredUsers.map((user) => (
              <tr key={user.id} className="block border-b border-border p-4 hover:bg-muted/50 md:table-row md:p-0">
                <td className="block py-1 md:table-cell md:py-4 md:px-6">
                  <div>
                    <div className="mb-1">{user.name}</div>
                    <div className="text-sm text-muted-foreground">{user.email}</div>
                  </div>
                </td>
                <td className="block py-1 md:table-cell md:py-4 md:px-6">
                  <span
                    className={`px-3 py-1 rounded-full text-sm ${
                      user.role === "admin"
                        ? "bg-primary/10 text-primary"
                        : user.role === "profesor"
                          ? "bg-primary/10 text-primary"
                          : user.role === "investigador"
                            ? "bg-secondary/10 text-secondary"
                            : user.role === "observador"
                              ? "bg-warning/10 text-warning"
                              : "bg-success/10 text-success"
                    }`}
                  >
                    {user.role === "admin"
                      ? "Administración"
                      : user.role === "profesor"
                        ? "Docente"
                        : user.role === "investigador"
                          ? "Investigador"
                          : user.role === "observador"
                            ? "Observador"
                            : "Estudiante"}
                  </span>
                </td>
                <td className="block py-1 md:table-cell md:py-4 md:px-6"><span className="md:hidden text-muted-foreground">Cursos: </span>{user.courses}</td>
                <td className="block py-1 md:table-cell md:py-4 md:px-6">
                  <span className="md:hidden text-sm text-muted-foreground">Estado: </span>
                  <button
                    type="button"
                    onClick={() => onToggleStatus(user.id)}
                    aria-label={`Estado: ${user.status === "active" ? "activo" : "inactivo"}. ${user.status === "active" ? "Desactivar" : "Activar"} usuario ${user.name || user.email}`}
                    title={user.status === "active" ? "Clic para desactivar" : "Clic para activar"}
                    className={`px-3 py-1 rounded-full text-sm ${
                      user.status === "active" ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive"
                    }`}
                  >
                    {user.status === "active" ? "Activo" : "Inactivo"}
                  </button>
                </td>
                <td className="block py-1 md:table-cell md:py-4 md:px-6">
                  <div className="flex items-center gap-2 md:justify-end">
                    <button
                      type="button"
                      onClick={() => onEditRequest(user)}
                      aria-label={`Editar usuario ${user.name || user.email}`}
                      className="p-2 hover:bg-muted rounded-lg transition-colors"
                    >
                      <Edit className="w-4 h-4 text-muted-foreground" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteRequest(user)}
                      aria-label={`Eliminar usuario ${user.name || user.email}`}
                      className="p-2 hover:bg-destructive/10 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4 text-destructive" aria-hidden="true" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filteredUsers.length === 0 && (
              <tr className="block md:table-row">
                <td colSpan={5} className="block py-6 px-6 text-center text-sm text-muted-foreground md:table-cell">
                  No hay usuarios que coincidan con la búsqueda.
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
