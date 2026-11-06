"use client";

import { useEffect } from "react";
import Image from "next/image";

import { LogoutButton } from "./LogoutButton";

type RolePageHeaderProps = {
  roleLabel: string;
  pageTitle: string;
};

/**
 * Cabecera mínima para paneles de rol sin pestañas (Observador, Investigador):
 * identidad, rol actual y cierre de sesión siempre visibles, más enlace de salto.
 */
export function RolePageHeader({ roleLabel, pageTitle }: RolePageHeaderProps) {
  useEffect(() => {
    const title = `${pageTitle} · Panel ${roleLabel} · AtenDynex`;
    document.title = title;
    const timer = window.setTimeout(() => {
      document.title = title;
    }, 300);
    return () => window.clearTimeout(timer);
  }, [pageTitle, roleLabel]);

  return (
    <>
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-card focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-foreground focus:shadow-lg"
      >
        Saltar al contenido principal
      </a>
      <header className="sticky top-0 z-30 w-full border-b border-border bg-card/80 shadow-sm backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 lg:px-2">
          <div className="flex items-center gap-3">
            <Image src="/brand/atendynex-logo.svg" alt="AtenDynex" width={160} height={48} className="h-10 w-28 object-contain sm:w-40" priority />
            <span className="hidden h-8 w-px bg-border sm:block" aria-hidden="true" />
            <span className="text-sm font-semibold text-foreground">
              <span className="sr-only">Panel de </span>
              {roleLabel}
            </span>
          </div>
          <LogoutButton />
        </div>
      </header>
    </>
  );
}
