export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#061226] px-8 py-12 text-slate-400">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">
        <div>
          <h3 className="text-xl font-bold text-white">
            Business Vision
          </h3>

          <p className="mt-3 max-w-md">
            Inteligência operacional, gestão estratégica e plataformas
            corporativas conectadas.
          </p>

          <div className="mt-5 space-y-1 text-xs leading-relaxed">
            <p className="font-semibold text-slate-300">
              Business Vision — Consultoria e Tecnologia
            </p>

            <p>
              Marca operada por 59.612.982 MILTON RUBENS COSTA PINTO
            </p>

            <p>CNPJ: 59.612.982/0001-15</p>
            <p>Santarém – Pará – Brasil</p>
          </div>
        </div>

        <div className="grid content-start gap-2 text-sm">
          <h4 className="mb-2 font-semibold text-white">
            Soluções
          </h4>

          <a className="transition hover:text-white" href="/">
            Home
          </a>

          <a className="transition hover:text-white" href="/rh">
            Business Vision RH
          </a>

          <a
            className="transition hover:text-white"
            href="/#ecossistema"
          >
            Ecossistema
          </a>

          <a
            className="transition hover:text-white"
            href="/#segmentos"
          >
            Segmentos
          </a>
        </div>

        <div className="grid content-start gap-2 text-sm">
          <h4 className="mb-2 font-semibold text-white">
            Informações legais
          </h4>

          <a
            className="transition hover:text-white"
            href="/politica-de-privacidade"
          >
            Política de Privacidade
          </a>

          <a
            className="transition hover:text-white"
            href="/termos-de-uso"
          >
            Termos de Uso
          </a>

          <a
            className="transition hover:text-white"
            href="/exclusao-de-dados"
          >
            Exclusão de Dados
          </a>

          <a
            className="transition hover:text-white"
            href="/contato"
          >
            Contato
          </a>
        </div>
      </div>

      <div className="mx-auto mt-10 max-w-7xl border-t border-white/5 pt-6 text-xs">
        © {new Date().getFullYear()} Business Vision. Todos os direitos
        reservados.
      </div>
    </footer>
  );
}
