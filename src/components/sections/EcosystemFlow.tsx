import Link from "next/link";

import {
  Users,
  BarChart3,
  Workflow,
  Headset,
  BriefcaseBusiness,
  ArrowRight,
} from "lucide-react";

const modules = [
  {
    href: "/rh",
    icon: Users,
    area: "Pessoas",
    module: "Business Vision RH",
    description:
      "Controle de colaboradores, férias, documentos, solicitações e indicadores de RH.",
    items: ["Colaboradores", "Férias", "Documentos", "Solicitações"],
  },
  {
    href: "/analytics",
    icon: BarChart3,
    area: "Dados",
    module: "Business Vision Analytics",
    description:
      "Dashboards, KPIs e relatórios para transformar operação em decisão.",
    items: ["Dashboards", "KPIs", "Power BI", "Relatórios"],
  },
  {
    href: "/automations",
    icon: Workflow,
    area: "Processos",
    module: "Business Vision Automations",
    description:
      "Automação de rotinas, fluxos de aprovação e padronização operacional.",
    items: ["Fluxos", "Aprovações", "Integrações", "Padronização"],
  },
  {
    href: "/service",
    icon: Headset,
    area: "Demandas",
    module: "Business Vision Service",
    description:
      "Central de chamados para solicitações, histórico, prazos e acompanhamento.",
    items: ["Chamados", "SLA", "Histórico", "Atendimento"],
  },
  {
    href: "/projects",
    icon: BriefcaseBusiness,
    area: "Projetos",
    module: "Business Vision Projects",
    description:
      "Gestão de iniciativas, entregas, responsáveis, prazos e evolução dos projetos.",
    items: ["Etapas", "Prazos", "Entregas", "Responsáveis"],
  },
];

export function EcosystemFlow() {
  return (
    <section
      id="ecossistema"
      className="relative overflow-hidden bg-[#061226] px-8 py-28 text-white"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.16),transparent_45%)]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-cyan-400">
            Ecossistema Business Vision
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Cada área da empresa conectada a uma solução prática.
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-300">
            O Hub organiza as principais frentes da operação em módulos que se
            conectam entre si: pessoas, dados, processos, demandas e projetos.
          </p>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-5">
          {modules.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                href={item.href}
                key={item.module}
                className="group relative rounded-3xl border border-blue-400/15 bg-[#0B1C39]/90 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:bg-[#102449]"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-cyan-300">
                  <Icon size={26} />
                </div>

                <p className="text-sm font-semibold uppercase tracking-widest text-slate-500">
                  {item.area}
                </p>

                <h3 className="mt-3 text-xl font-bold">{item.module}</h3>

                <p className="mt-4 min-h-[96px] text-sm leading-7 text-slate-400">
                  {item.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {item.items.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-blue-400/10 bg-blue-500/10 px-3 py-1 text-xs text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-7 flex items-center gap-2 text-sm font-bold text-cyan-400 opacity-80 transition group-hover:opacity-100">
                  Conhecer módulo
                  <ArrowRight size={16} />
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-16 rounded-[32px] border border-blue-400/15 bg-[#08172F]/80 p-8 backdrop-blur-sm md:flex md:items-center md:justify-between">
          <div>
            <h3 className="text-2xl font-bold">
              O cliente não precisa entender sistemas. Ele precisa resolver
              problemas.
            </h3>

            <p className="mt-3 max-w-3xl text-slate-400">
              Por isso a Business Vision apresenta soluções por área crítica da
              operação e conduz o cliente para diagnóstico, demonstração ou
              implantação.
            </p>
          </div>

          <Link
            href="/diagnostico"
            className="mt-6 inline-flex rounded-xl bg-[#2563EB] px-7 py-4 font-bold text-white hover:bg-[#1D4ED8] md:mt-0"
          >
            Solicitar Diagnóstico
          </Link>
        </div>
      </div>
    </section>
  );
}