import {
  Users,
  BarChart3,
  Workflow,
  FileText,
  Headset,
  BriefcaseBusiness,
} from "lucide-react";

const challenges = [
  {
    icon: Users,
    title: "Equipe",
    description:
      "Dificuldade para acompanhar colaboradores, férias, documentos e movimentações.",
  },
  {
    icon: BarChart3,
    title: "Indicadores",
    description:
      "Falta de visibilidade sobre resultados, metas e desempenho operacional.",
  },
  {
    icon: Workflow,
    title: "Processos",
    description:
      "Atividades manuais, retrabalho e ausência de padronização.",
  },
  {
    icon: FileText,
    title: "Documentos",
    description:
      "Informações espalhadas e dificuldade para localizar registros importantes.",
  },
  {
    icon: Headset,
    title: "Demandas",
    description:
      "Solicitações sem controle, histórico ou acompanhamento estruturado.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Projetos",
    description:
      "Falta de visibilidade sobre prazos, entregas e evolução das iniciativas.",
  },
];

export function Challenges() {
  return (
    <section className="bg-[#08172F] px-8 py-28 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-cyan-400">
            Diagnóstico Operacional
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            O que está limitando sua operação hoje?
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-300">
            Identificamos gargalos operacionais e conectamos soluções para gerar
            mais controle, produtividade e visibilidade.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {challenges.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group rounded-3xl border border-blue-500/10 bg-[#0B1C39] p-8 transition-all duration-300 hover:border-blue-500/40 hover:bg-[#102449]"
              >
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-cyan-300">
                  <Icon size={28} />
                </div>

                <h3 className="text-2xl font-bold">{item.title}</h3>

                <p className="mt-4 leading-7 text-slate-400">
                  {item.description}
                </p>

                <div className="mt-6 text-sm font-semibold text-cyan-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  Descobrir soluções →
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}