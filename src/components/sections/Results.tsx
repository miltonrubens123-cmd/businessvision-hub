import {
  Repeat,
  Eye,
  Users,
  Headset,
  CalendarCheck,
  ArrowRight,
} from "lucide-react";

const results = [
  {
    icon: Repeat,
    problem: "Retrabalho operacional",
    result: "Processos mais padronizados",
    solution: "Automação e fluxos internos",
  },
  {
    icon: Eye,
    problem: "Falta de visibilidade",
    result: "Indicadores mais claros",
    solution: "Dashboards e KPIs executivos",
  },
  {
    icon: Users,
    problem: "Controle manual da equipe",
    result: "Gestão de pessoas centralizada",
    solution: "Business Vision RH",
  },
  {
    icon: Headset,
    problem: "Solicitações perdidas",
    result: "Demandas rastreáveis",
    solution: "Central de chamados",
  },
  {
    icon: CalendarCheck,
    problem: "Projetos sem previsibilidade",
    result: "Entregas acompanhadas",
    solution: "Gestão de projetos",
  },
];

export function Results() {
  return (
    <section className="relative overflow-hidden bg-[#08172F] px-8 py-28 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_left,rgba(37,99,235,0.14),transparent_42%)]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-cyan-400">
            Resultados
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Transformamos gargalos operacionais em controle e decisão.
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-300">
            A Business Vision conecta diagnóstico, tecnologia e acompanhamento
            para gerar evolução prática na gestão da empresa.
          </p>
        </div>

        <div className="mt-16 grid gap-5">
          {results.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.problem}
                className="grid gap-6 rounded-3xl border border-blue-400/15 bg-[#0B1C39]/90 p-6 transition hover:border-cyan-400/40 hover:bg-[#102449] md:grid-cols-[1fr_auto_1fr_auto_1fr]"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-500/10 text-cyan-300">
                    <Icon size={24} />
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                      Gargalo
                    </p>
                    <h3 className="mt-2 text-xl font-bold">{item.problem}</h3>
                  </div>
                </div>

                <ArrowRight className="hidden self-center text-blue-400 md:block" />

                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                    Resultado esperado
                  </p>
                  <h3 className="mt-2 text-xl font-bold text-cyan-300">
                    {item.result}
                  </h3>
                </div>

                <ArrowRight className="hidden self-center text-blue-400 md:block" />

                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
                    Caminho
                  </p>
                  <h3 className="mt-2 text-xl font-bold">{item.solution}</h3>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}