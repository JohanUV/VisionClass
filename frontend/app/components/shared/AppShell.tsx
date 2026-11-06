"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";

import { EditableProfileMenu } from "./EditableProfileMenu";
import { LogoutButton } from "./LogoutButton";
import {
  getNavConfig,
  type AppShellRole,
  type TabByRole,
} from "./nav-config";

export type AppShellProps<R extends AppShellRole> = {
  role: R;
  activeItem: TabByRole[R];
  onItemChange: (item: TabByRole[R]) => void;
};

export function AppShell<R extends AppShellRole>({
  role,
  activeItem,
  onItemChange,
}: AppShellProps<R>) {
  const [open, setOpen] = useState(false);
  const config = getNavConfig(role);
  const items = config.getItems();
  const activeLabel = items.find((item) => item.id === activeItem)?.label;

  // Título de pestaña descriptivo por sección (las páginas de panel son componentes cliente).
  useEffect(() => {
    const title = `${activeLabel ? `${activeLabel} · ` : ""}Panel ${config.roleLabel} · AtenDynex`;
    document.title = title;
    // Next aplica el título de metadata tras la hidratación; se reafirma en el siguiente ciclo.
    const timer = window.setTimeout(() => {
      document.title = title;
    }, 300);
    return () => window.clearTimeout(timer);
  }, [activeLabel, config.roleLabel]);

  const goTo = (id: TabByRole[R]) => {
    onItemChange(id);
    setOpen(false);
    // Lleva el foco al contenido nuevo para lectores de pantalla y teclado.
    window.requestAnimationFrame(() => {
      const main = document.getElementById("contenido-principal");
      if (main) {
        if (!main.hasAttribute("tabindex")) main.setAttribute("tabindex", "-1");
        main.focus({ preventScroll: false });
      }
    });
  };

  return (
    <>
    <a
      href="#contenido-principal"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-card focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-foreground focus:shadow-lg"
    >
      Saltar al contenido principal
    </a>
    <header className="w-full sticky top-0 z-30 backdrop-blur-md bg-card/80 border-b border-border shadow-sm">
      <div className="relative max-w-6xl mx-auto px-4 lg:px-2 py-3 flex items-center justify-between gap-2 sm:gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            className="md:hidden p-2 rounded-lg border border-border"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? "Cerrar menú" : config.mobileMenuLabel}
            aria-expanded={open}
            aria-controls="appshell-nav"
          >
            {open ? <X className="w-5 h-5 text-foreground" aria-hidden="true" /> : <Menu className="w-5 h-5 text-foreground" aria-hidden="true" />}
          </button>
          <div className="flex items-center gap-3">
            <div className="h-12 w-28 sm:w-40 rounded-lg bg-card p-1 flex items-center justify-center">
              <Image
                src="/brand/atendynex-logo.svg"
                alt="AtenDynex"
                width={160}
                height={48}
                className="h-full w-full object-contain"
                priority
              />
            </div>
            <div className="hidden h-8 w-px bg-border sm:block" aria-hidden="true" />
            <span className="hidden text-sm font-semibold text-foreground sm:inline">
              <span className="sr-only">Panel de </span>
              {config.roleLabel}
            </span>
          </div>
        </div>

        <nav
          id="appshell-nav"
          aria-label={`Navegación del panel ${config.roleLabel.toLowerCase()}`}
          className={`${
            open ? "flex" : "hidden"
          } absolute left-4 right-4 top-full z-40 flex-col items-stretch gap-2 rounded-2xl bg-muted px-2 py-2 shadow-lg md:static md:flex md:flex-row md:items-center md:bg-transparent md:px-0 md:py-0 md:shadow-none`}
        >
          {items.map((item) => {
            const isActive = activeItem === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isActive ? "page" : undefined}
                onClick={() => goTo(item.id)}
                className={`px-4 py-2 text-sm rounded-full transition-all ${
                  isActive
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-slate-600 hover:text-foreground hover:bg-muted"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {config.profileMode === "editable" && (role === "student" || role === "instructor") ? (
          <EditableProfileMenu role={role} />
        ) : (
          <LogoutButton />
        )}
      </div>
    </header>
    </>
  );
}
