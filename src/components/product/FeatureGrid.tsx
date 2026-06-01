import { LucideIcon } from "lucide-react";

type Feature = {
  icon: LucideIcon;
  title: string;
  text: string;
};

type FeatureGridProps = {
  eyebrow: string;
  title: string;
  features: Feature[];
};

export function FeatureGrid({ eyebrow, title, features }: FeatureGridProps) {
  return (
    <section className="bg-[#08172F] px-8 py-28">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-cyan-400">
            {eyebrow}
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">{title}</h2>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {features.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="rounded-3xl border border-blue-400/15 bg-[#0B1C39] p-7 transition hover:border-cyan-400/40 hover:bg-[#102449]"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-cyan-300">
                  <Icon size={26} />
                </div>

                <h3 className="text-2xl font-bold">{item.title}</h3>

                <p className="mt-4 leading-7 text-slate-400">{item.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}