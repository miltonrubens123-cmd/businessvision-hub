type DemoMetric = {
  label: string;
  value: string;
};

type DemoPanelProps = {
  title: string;
  subtitle: string;
  metrics: DemoMetric[];
  movements?: string[];
};

export function DemoPanel({ title, subtitle, metrics, movements = [] }: DemoPanelProps) {
  return (
    <div className="rounded-[32px] border border-blue-400/15 bg-[#0B1C39]/90 p-8 shadow-2xl shadow-black/40">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-400">{subtitle}</p>
          <h2 className="mt-1 text-2xl font-bold">{title}</h2>
        </div>

        <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-300">
          Demo
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {metrics.map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-blue-400/10 bg-[#061226] p-5"
          >
            <p className="text-sm text-slate-400">{item.label}</p>
            <strong className="mt-3 block text-3xl text-cyan-300">
              {item.value}
            </strong>
          </div>
        ))}
      </div>

      {movements.length > 0 && (
        <div className="mt-6 rounded-2xl border border-blue-400/10 bg-[#061226] p-5">
          <p className="text-sm font-semibold text-slate-300">
            Últimas movimentações
          </p>

          <div className="mt-4 space-y-3 text-sm text-slate-400">
            {movements.map((item) => (
              <p key={item}>• {item}</p>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}