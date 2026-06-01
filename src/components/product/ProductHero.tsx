import { ArrowRight } from "lucide-react";
import { ReactNode } from "react";

type ProductHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  primaryAction?: string;
  secondaryAction?: string;
  children?: ReactNode;
};

export function ProductHero({
  eyebrow,
  title,
  description,
  primaryAction = "Solicitar demonstração",
  secondaryAction = "Falar com especialista",
  children,
}: ProductHeroProps) {
  return (
    <section className="relative overflow-hidden px-8 pb-24 pt-40">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_right,rgba(37,99,235,0.22),transparent_42%)]" />

      <div className="relative mx-auto grid max-w-7xl gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.35em] text-cyan-400">
            {eyebrow}
          </p>

          <h1 className="text-4xl font-bold leading-tight md:text-5xl">
            {title}
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-300">
            {description}
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <button className="flex items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-7 py-4 font-bold text-white hover:bg-[#1D4ED8]">
              {primaryAction}
              <ArrowRight size={18} />
            </button>

            <button className="rounded-xl border border-blue-400/30 px-7 py-4 font-bold text-white hover:bg-blue-500/10">
              {secondaryAction}
            </button>
          </div>
        </div>

        {children}
      </div>
    </section>
  );
}