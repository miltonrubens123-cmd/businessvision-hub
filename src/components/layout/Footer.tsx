export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#061226] px-8 py-12 text-slate-400">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:justify-between">
        <div>
          <h3 className="text-xl font-bold text-white">
            Business Vision
          </h3>

          <p className="mt-3 max-w-md">
            Inteligência operacional, gestão estratégica e plataformas
            corporativas conectadas.
          </p>
        </div>

        <div className="grid gap-2 text-sm">
          <a href="/">Home</a>
          <a href="/rh">Business Vision RH</a>
          <a href="/#ecossistema">Ecossistema</a>
          <a href="/#segmentos">Segmentos</a>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-7xl border-t border-white/5 pt-6 text-xs">
        © {new Date().getFullYear()} Business Vision. Todos os direitos
        reservados.
      </div>

      <div className="mx-auto mt-4 max-w-7xl space-y-1 text-xs leading-relaxed">
        <p>Business Vision — Consultoria e Tecnologia</p>
        <p>Razão social: 59.612.982 MILTON RUBENS COSTA PINTO</p>
        <p>CNPJ: 59.612.982/0001-15</p>
        <p>Santarém – Pará – Brasil</p>
      </div>
    </footer>
  );
}
