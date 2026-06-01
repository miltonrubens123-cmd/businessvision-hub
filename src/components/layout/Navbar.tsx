import Image from "next/image";
import Link from "next/link";

export function Navbar() {
  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/5 bg-[#061226]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-4">
        {/* Logo - Sempre volta para Home */}
        <Link href="/" className="flex items-center gap-4">
          <Image
            src="/assets/logo/logo-business-vision.png"
            alt="Business Vision"
            width={46}
            height={46}
            priority
          />

          <div>
            <div className="text-xl font-bold leading-none text-white">
              Business Vision
            </div>

            <div className="mt-1 text-xs text-slate-300">
              Consultoria e Tecnologia
            </div>
          </div>
        </Link>

        {/* Navegação */}
        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-300 lg:flex">
          <Link
            href="/#ecossistema"
            className="transition hover:text-white"
          >
            Soluções
          </Link>

          <Link
            href="/#segmentos"
            className="transition hover:text-white"
          >
            Segmentos
          </Link>

          <Link
            href="/diagnostico"
            className="transition hover:text-white"
          >
            Diagnóstico
          </Link>
        </nav>

        {/* Ações */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/login"
            className="rounded-full border border-blue-400/30 px-5 py-2.5 text-sm font-semibold text-slate-200 transition hover:bg-blue-500/10"
          >
            Área do Cliente
          </Link>

          <Link
            href="/diagnostico"
            className="rounded-full bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-900/40 transition hover:bg-[#1D4ED8]"
          >
            Diagnóstico
          </Link>
        </div>
      </div>
    </header>
  );
}