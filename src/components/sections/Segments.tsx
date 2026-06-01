import { Factory, Truck, Store, Building2, Boxes, ArrowRight } from "lucide-react";

const segments = [
  {
    icon: Truck,
    title: "Distribuidores",
    description:
      "Controle operacional, indicadores comerciais, gestão de equipes, demandas internas e acompanhamento de performance.",
    focus: "Foco inicial",
  },
  {
    icon: Boxes,
    title: "Logística",
    description:
      "Visibilidade de processos, acompanhamento de entregas, produtividade operacional e gestão de solicitações.",
    focus: "Operação",
  },
  {
    icon: Factory,
    title: "Indústrias",
    description:
      "Padronização de processos, indicadores produtivos, controle de rotinas e acompanhamento de projetos internos.",
    focus: "Processos",
  },
  {
    icon: Store,
    title: "Comércio",
    description:
      "Gestão de indicadores, acompanhamento de equipe, organização de demandas e visão gerencial do negócio.",
    focus: "Gestão",
  },
  {
    icon: Building2,
    title: "Serviços",
    description:
      "Controle de atendimentos, projetos, produtividade, documentos e relacionamento com clientes.",
    focus: "Escala",
  },
];

export function Segments() {
  return (
    <section id="segmentos" className="bg-[#08172F] px-8 py-28 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-cyan-400">
              Segmentos
            </p>

            <h2 className="text-4xl font-bold md:text-5xl">
              Soluções para empresas que dependem de operação bem controlada.
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-300">
              Atuamos onde gestão, dados e execução precisam caminhar juntos.
              O foco inicial está em empresas com rotinas operacionais, equipes
              distribuídas e necessidade de visibilidade gerencial.
            </p>
          </div>

          <div className="grid gap-5">
            {segments.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="group grid gap-5 rounded-3xl border border-blue-400/15 bg-[#0B1C39] p-6 transition hover:border-cyan-400/40 hover:bg-[#102449] md:grid-cols-[auto_1fr_auto]"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-cyan-300">
                    <Icon size={26} />
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="text-2xl font-bold">{item.title}</h3>
                      <span className="rounded-full border border-blue-400/15 bg-blue-500/10 px-3 py-1 text-xs font-semibold text-slate-300">
                        {item.focus}
                      </span>
                    </div>

                    <p className="mt-3 leading-7 text-slate-400">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex items-center text-cyan-400 opacity-70 transition group-hover:translate-x-1 group-hover:opacity-100">
                    <ArrowRight size={22} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}