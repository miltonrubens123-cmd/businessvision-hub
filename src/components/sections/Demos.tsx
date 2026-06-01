import { ArrowRight, BarChart3, BriefcaseBusiness, Headset, Users } from "lucide-react";

const demos = [
  {
    icon: Users,
    title: "Gestão RH",
    description: "Colaboradores, férias, documentos, solicitações e indicadores de pessoas.",
    status: "Demo planejada",
  },
  {
    icon: BarChart3,
    title: "Analytics",
    description: "Dashboards executivos, KPIs operacionais e visão estratégica dos dados.",
    status: "Demo planejada",
  },
  {
    icon: Headset,
    title: "Demandas",
    description: "Central de chamados, acompanhamento de solicitações e histórico de atendimento.",
    status: "Demo planejada",
  },
  {
    icon: BriefcaseBusiness,
    title: "Projetos",
    description: "Prazos, etapas, responsáveis, entregas e evolução das iniciativas.",
    status: "Demo planejada",
  },
];

export function Demos() {
  return (
    <section id="demos" className="bg-[#061226] px-8 py-28 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-cyan-400">
              Demonstrações
            </p>

            <h2 className="text-4xl font-bold md:text-5xl">
              Veja o ecossistema funcionando antes de contratar.
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-300">
              A proposta da Business Vision é permitir que o cliente entenda as soluções
              na prática, com ambientes demonstrativos e dados fictícios.
            </p>
          </div>

          <div className="rounded-[32px] border border-blue-400/15 bg-[#08172F] p-8">
            <p className="text-sm uppercase tracking-widest text-slate-500">
              Futuro ambiente
            </p>

            <h3 className="mt-3 text-2xl font-bold">demo.businessvision.com.br</h3>

            <p className="mt-3 text-slate-400">
              Área pública controlada para apresentar módulos, fluxos e telas do portal sem expor dados reais.
            </p>
          </div>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {demos.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group rounded-3xl border border-blue-400/15 bg-[#0B1C39] p-7 transition hover:-translate-y-1 hover:border-cyan-400/40 hover:bg-[#102449]"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-cyan-300">
                  <Icon size={26} />
                </div>

                <div className="mb-4 inline-flex rounded-full border border-blue-400/15 bg-blue-500/10 px-3 py-1 text-xs font-semibold text-slate-300">
                  {item.status}
                </div>

                <h3 className="text-2xl font-bold">{item.title}</h3>

                <p className="mt-4 min-h-[112px] text-sm leading-7 text-slate-400">
                  {item.description}
                </p>

                <button className="mt-6 flex items-center gap-2 text-sm font-bold text-cyan-400 opacity-80 transition group-hover:opacity-100">
                  Ver estrutura
                  <ArrowRight size={16} />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}