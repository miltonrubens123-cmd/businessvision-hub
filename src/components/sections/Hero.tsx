import {
  ArrowRight,
  BarChart3,
  Users,
  Workflow,
  BriefcaseBusiness,
} from "lucide-react";

const challenges = [
  {
    icon: Users,
    title: "Pessoas",
    text: "RH, férias, escalas e gestão organizacional.",
  },
  {
    icon: BarChart3,
    title: "Indicadores",
    text: "KPIs, dashboards e inteligência operacional.",
  },
  {
    icon: Workflow,
    title: "Processos",
    text: "Automações e padronização de rotinas.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Operações",
    text: "Demandas, projetos e execução.",
  },
];

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#061226] px-8 pt-36 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_right,rgba(37,99,235,0.25),transparent_40%)]" />

      <div className="absolute left-0 top-0 h-full w-[500px] opacity-40">
        <div className="absolute left-[-80px] top-10 h-72 w-72 rotate-45 border border-fuchsia-500/20" />
        <div className="absolute left-20 top-56 h-96 w-96 rotate-45 border border-blue-500/20" />
        <div className="absolute left-[-30px] top-[520px] h-60 w-60 rotate-45 border border-cyan-500/20" />
      </div>

      <div className="relative mx-auto max-w-7xl">
        <div className="max-w-4xl">
          <p className="mb-6 text-sm font-semibold uppercase tracking-[0.35em] text-cyan-400">
            Business Vision
          </p>

          <h1 className="text-4xl font-bold leading-tight md:text-5xl">
            Sua operação gera dados.
            <br />
            Nós transformamos em decisões.
          </h1>

          <p className="mt-6 max-w-3xl text-xl leading-7 text-slate-300">
            Conectamos pessoas, indicadores, processos e operações em um único
            ecossistema para empresas que precisam de controle, visibilidade e
            crescimento sustentável.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <button className="flex items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-7 py-4 font-semibold text-white hover:bg-[#1D4ED8]">
              Solicitar Diagnóstico
              <ArrowRight size={18} />
            </button>

            <button className="rounded-xl border border-blue-400/30 px-7 py-4 font-semibold text-white hover:bg-blue-500/10">
              Conhecer Ecossistema
            </button>
          </div>
        </div>

        <div className="mt-24 grid gap-6 md:grid-cols-4">
          {challenges.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group rounded-3xl border border-blue-400/15 bg-[#0B1C39]/80 p-6 backdrop-blur-sm transition-all hover:border-blue-400/40 hover:bg-[#102449]"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-300">
                  <Icon size={26} />
                </div>

                <h3 className="text-xl font-bold">{item.title}</h3>

                <p className="mt-3 text-sm leading-7 text-slate-400">
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-24 rounded-[32px] border border-blue-400/15 bg-[#08172F]/80 p-8 backdrop-blur-sm">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <p className="text-sm uppercase tracking-widest text-slate-500">
                VISIBILIDADE
              </p>
              <h3 className="mt-3 text-3xl font-bold">100%</h3>
            </div>

            <div>
              <p className="text-sm uppercase tracking-widest text-slate-500">
                PROCESSOS
              </p>
              <h3 className="mt-3 text-3xl font-bold">Integrados</h3>
            </div>

            <div>
              <p className="text-sm uppercase tracking-widest text-slate-500">
                DADOS
              </p>
              <h3 className="mt-3 text-3xl font-bold">Centralizados</h3>
            </div>

            <div>
              <p className="text-sm uppercase tracking-widest text-slate-500">
                DECISÕES
              </p>
              <h3 className="mt-3 text-3xl font-bold">Mais rápidas</h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}