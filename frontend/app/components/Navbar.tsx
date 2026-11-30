"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Button } from "@/app/ui/button";
import Image from "next/image";

interface NavbarProps {
  onNavigateToLogin: () => void;
}

const NAV_LINKS = [
  { id: "inicio", label: "Inicio" },
  { id: "para-quien", label: "Para quién es" },
  { id: "como-funciona", label: "Cómo funciona" },
  { id: "consentimiento", label: "Privacidad" },
  { id: "nosotros", label: "Proyecto" },
  { id: "contacto", label: "Contacto" },
] as const;

export function Navbar({ onNavigateToLogin }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    setIsMobileMenuOpen(false);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
      return;
    }
    router.push(`/#${id}`);
  };

  return (
    <>
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-900 focus:shadow-lg"
      >
        Saltar al contenido principal
      </a>
      <nav
        aria-label="Navegación principal"
        className={`fixed top-0 left-0 right-0 z-50 border-b transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm border-slate-200"
            : "bg-white/80 backdrop-blur-md border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <button
              type="button"
              aria-label="AtenDynex, ir al inicio"
              className="flex items-center gap-3 rounded-lg"
              onClick={() => scrollToSection("inicio")}
            >
              <span className="w-36 h-8 sm:w-40 flex items-center">
                <Image
                  src="/brand/atendynex-logo.svg"
                  alt=""
                  width={160}
                  height={32}
                  className="h-full w-full object-contain"
                  priority
                />
              </span>
            </button>

            <div className="hidden lg:flex items-center gap-1 xl:gap-2">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => scrollToSection(link.id)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-indigo-700"
                >
                  {link.label}
                </button>
              ))}
              <Button size="sm" className="ml-2 h-9 rounded-lg px-4" onClick={onNavigateToLogin}>
                Iniciar sesión
              </Button>
            </div>

            <button
              type="button"
              className="lg:hidden rounded-lg p-2 text-slate-900 hover:bg-slate-100"
              aria-label={isMobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={isMobileMenuOpen}
              aria-controls="menu-movil"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" aria-hidden="true" /> : <Menu className="w-6 h-6" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div id="menu-movil" className="lg:hidden bg-white border-t border-slate-100 shadow-lg">
            <div className="px-4 py-4 space-y-1">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => scrollToSection(link.id)}
                  className="block w-full text-left px-4 py-3 text-slate-700 font-medium hover:bg-slate-50 rounded-lg transition-colors"
                >
                  {link.label}
                </button>
              ))}
              <div className="pt-2">
                <Button className="w-full h-11" onClick={onNavigateToLogin}>
                  Iniciar sesión
                </Button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
