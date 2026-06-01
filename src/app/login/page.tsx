import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import Link from "next/link";
import { Lock, ShieldCheck, Building2 } from "lucide-react";

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-[#061226] text-white">
      <Navbar />

      <section className="relative overflow-hidden px-8 pt-40 pb-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_right,rgba(37,99,235,0.22),transparent_40%)]" />

        <div className="relative mx-auto max-w-6xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-cyan-400">
                Área do Cliente
              </p>

              <h1 className="text-5xl font-bold leading-tight">
                Ambiente exclusivo para clientes Business Vision.
              </h1>

              <p className="mt-8 text-lg leading-8 text-slate-300">
                A plataforma reúne indicadores, projetos, demandas,
                documentos e soluções contratadas em um único ambiente
                corporativo.
              </p>

              <div className="mt-10 grid gap-4">
                <div className="flex items-center gap-4 rounded-2xl border border-blue-400/15 bg-[#0B1C39] p-5">
                  <ShieldCheck className="text-cyan-400" size={26} />
                  <span>Acesso seguro e controlado</span>
                </div>

                <div className="flex items-center gap-4 rounded-2xl border border-blue-400/15 bg-[#0B1C39] p-5">
                  <Building2 className="text-cyan-400" size={26} />
                  <span>Ambiente personalizado por empresa</span>
                </div>

                <div className="flex items-center gap-4 rounded-2xl border border-blue-400/15 bg-[#0B1C39] p-5">
                  <Lock className="text-cyan-400" size={26} />
                  <span>Gestão centralizada de informações</span>
                </div>
              </div>
            </div>

            <div className="rounded-[32px] border border-blue-400/15 bg-[#0B1C39] p-10">
              <div className="mb-8 text-center">
                <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-blue-500/10">
                  <Lock className="text-cyan-400" size={34} />
                </div>

                <h2 className="text-3xl font-bold">
                  Portal em implantação
                </h2>

                <p className="mt-4 text-slate-400">
                  O ambiente de acesso está sendo integrado ao ecossistema
                  Business Vision.
                </p>
              </div>

              <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/10 p-5 text-center">
                Clientes ativos receberão suas credenciais de acesso
                diretamente pela equipe Business Vision.
              </div>

              <Link
                href="/diagnostico"
                className="mt-8 block rounded-xl bg-[#2563EB] px-6 py-4 text-center font-bold text-white transition hover:bg-[#1D4ED8]"
              >
                Solicitar Diagnóstico
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}