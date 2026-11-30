import Link from "next/link";
import { ArrowRight, BookOpen, Eye, GraduationCap, Microscope } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { SectionHeader } from "./SectionHeader";
import { roles } from "./content";

const roleIcons: LucideIcon[] = [GraduationCap, BookOpen, Eye, Microscope];

export function RolesSection() {
  return (
    <section id="roles" className="scroll-mt-16 bg-white py-12 md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={roles.eyebrow}
          title={roles.title}
          subtitle="Todos ingresan por el mismo inicio de sesión; la plataforma te lleva a tu panel según el rol de tu cuenta."
          align="center"
        />

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {roles.cards.map((role, index) => {
            const Icon = roleIcons[index];
            return (
              <article
                key={role.title}
                className="group flex flex-col rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-lg sm:p-7"
              >
                <div className="flex items-center gap-4">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <h3 className="text-xl font-bold text-foreground">{role.title}</h3>
                </div>

                <div className="mt-5 rounded-xl bg-indigo-50/70 p-4">
                  <span className="text-[0.7rem] font-bold uppercase tracking-[0.14em] text-primary">En la prueba</span>
                  <p className="mt-1 text-sm leading-6 text-foreground sm:text-[0.95rem]">{role.task}</p>
                </div>

                <ul className="mt-5 space-y-2.5">
                  {role.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3 text-sm leading-6 text-muted-foreground">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/login"
                  className="mt-6 inline-flex items-center gap-2 self-start rounded-lg text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  Ingresar con mi cuenta
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
