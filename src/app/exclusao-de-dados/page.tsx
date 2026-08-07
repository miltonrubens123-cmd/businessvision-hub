import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";

const CONTACT_EMAIL = "milton.rubens123@gmail.com";

export const metadata = {
  title: "Exclusão de Dados | Business Vision",
  description:
    "Instruções para solicitação de exclusão de dados na Business Vision.",
};

export default function DataDeletionPage() {
  return (
    <main className="min-h-screen bg-[#061226] text-slate-200">
      <Navbar />

      <section className="px-6 py-20 sm:px-8">
        <div className="mx-auto max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
            Business Vision
          </p>

          <h1 className="mt-4 text-4xl font-bold text-white sm:text-5xl">
            Exclusão de Dados
          </h1>

          <p className="mt-6 leading-7 text-slate-300">
            A Business Vision permite que usuários solicitem a exclusão
            dos dados relacionados às suas integrações e ao uso de nossas
            plataformas.
          </p>

          <div className="mt-12 space-y-10 leading-7 text-slate-300">
            <section>
              <h2 className="text-2xl font-semibold text-white">
                Como solicitar a exclusão
              </h2>

              <p className="mt-4">
                Envie uma solicitação para:
              </p>

              <p className="mt-3">
                <a
                  className="font-semibold text-blue-400 hover:text-blue-300"
                  href={`mailto:${CONTACT_EMAIL}`}
                >
                  {CONTACT_EMAIL}
                </a>
              </p>

              <p className="mt-4">
                Informe no assunto:{" "}
                <strong>Solicitação de Exclusão de Dados</strong>.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white">
                Dados de integrações do Instagram
              </h2>

              <p className="mt-4">
                Quando uma integração com o Instagram é removida ou uma
                solicitação automática de exclusão é recebida pela Meta,
                a Business Vision remove os dados vinculados à integração,
                incluindo credenciais de acesso, registros de interação e
                sessões de autorização relacionadas à conta.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white">
                Confirmação da solicitação
              </h2>

              <p className="mt-4">
                Solicitações automáticas podem gerar um código de
                confirmação e uma página de acompanhamento do processamento.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white">
                Prazo e retenção
              </h2>

              <p className="mt-4">
                Os dados são excluídos ou anonimizados quando não houver
                obrigação legal, regulatória, contratual ou necessidade de
                preservação para exercício regular de direitos.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white">
                Identificação
              </h2>

              <div className="mt-4 space-y-1">
                <p>Business Vision — Consultoria e Tecnologia</p>
                <p>Razão social: 59.612.982 MILTON RUBENS COSTA PINTO</p>
                <p>CNPJ: 59.612.982/0001-15</p>
                <p>Santarém – Pará – Brasil</p>
              </div>
            </section>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
