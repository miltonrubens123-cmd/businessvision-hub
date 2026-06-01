const items = [
  {
    title: "Pessoas",
    text: "Gestão RH, férias, escalas, documentos e solicitações.",
  },
  {
    title: "Dados",
    text: "Dashboards, KPIs, indicadores, relatórios e inteligência comercial.",
  },
  {
    title: "Processos",
    text: "Fluxos, automações, integrações e padronização operacional.",
  },
  {
    title: "Operações",
    text: "Demandas, chamados, acompanhamentos e controle de execução.",
  },
  {
    title: "Projetos",
    text: "Planejamento, implantação, monitoramento e evolução contínua.",
  },
];

export function Ecosystem() {
  return (
    <section id="ecossistema" className="bg-[#0B1220] px-8 py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-[#38BDF8]">
            Ecossistema
          </p>

          <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
            Um ambiente integrado para controlar áreas críticas da operação.
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-5">
          {items.map((item) => (
            <div
              key={item.title}
              className="rounded-3xl border border-slate-700 bg-[#111827] p-6 transition hover:-translate-y-1 hover:border-blue-500/60 hover:bg-[#162033]"
            >
              <h3 className="text-xl font-bold">{item.title}</h3>

              <p className="mt-4 text-sm leading-6 text-slate-400">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}