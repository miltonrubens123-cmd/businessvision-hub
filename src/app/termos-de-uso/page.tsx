import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";

export const metadata = {
  title: "Termos de Uso | Business Vision",
  description:
    "Termos e condições de uso dos serviços e plataformas da Business Vision.",
};

export default function TermsOfUsePage() {
  return (
    <main className="min-h-screen bg-[#061226] text-slate-200">
      <Navbar />

      <section className="px-6 py-20 sm:px-8">
        <div className="mx-auto max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
            Business Vision
          </p>

          <h1 className="mt-4 text-4xl font-bold text-white sm:text-5xl">
            Termos de Uso
          </h1>

          <p className="mt-6 text-sm text-slate-400">
            Última atualização: 07 de agosto de 2026
          </p>

          <div className="mt-12 space-y-10 leading-7 text-slate-300">
            <section>
              <h2 className="text-2xl font-semibold text-white">
                1. Sobre estes Termos
              </h2>

              <p className="mt-4">
                Estes Termos de Uso estabelecem as condições para utilização
                dos sites, sistemas, aplicações, integrações e demais serviços
                digitais disponibilizados pela Business Vision.
              </p>

              <p className="mt-4">
                Ao utilizar nossos serviços, o usuário declara estar de acordo
                com estes Termos e com a Política de Privacidade aplicável.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white">
                2. Serviços da Business Vision
              </h2>

              <p className="mt-4">
                A Business Vision desenvolve e disponibiliza soluções de
                tecnologia, automação, gestão empresarial, análise de dados e
                integração com plataformas de terceiros.
              </p>

              <p className="mt-4">
                Determinadas funcionalidades podem utilizar serviços externos,
                APIs e integrações disponibilizadas por outras empresas,
                estando também sujeitas às regras e políticas dessas
                plataformas.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white">
                3. Integrações com plataformas de terceiros
              </h2>

              <p className="mt-4">
                Algumas soluções da Business Vision podem ser integradas a
                serviços de terceiros, incluindo redes sociais, plataformas de
                comércio eletrônico, provedores de infraestrutura e outros
                serviços tecnológicos.
              </p>

              <p className="mt-4">
                O acesso a essas integrações ocorre mediante autorização do
                usuário e de acordo com as permissões disponibilizadas pela
                respectiva plataforma.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white">
                4. Integração com Instagram
              </h2>

              <p className="mt-4">
                Quando autorizado pelo usuário, determinadas aplicações da
                Business Vision podem acessar funcionalidades de contas
                profissionais do Instagram para gerenciamento de conteúdo,
                publicações, comentários e outras funcionalidades expressamente
                autorizadas pelo titular da conta.
              </p>

              <p className="mt-4">
                A Business Vision utiliza apenas as permissões necessárias para
                executar as funcionalidades disponibilizadas em seus sistemas.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white">
                5. Conteúdo e links de afiliados
              </h2>

              <p className="mt-4">
                Algumas aplicações podem gerar ou administrar conteúdo
                promocional contendo links de afiliados para produtos ou
                serviços comercializados por terceiros.
              </p>

              <p className="mt-4">
                A disponibilidade, preço, condições comerciais, entrega,
                garantia e demais informações referentes aos produtos são de
                responsabilidade das respectivas plataformas ou vendedores.
              </p>

              <p className="mt-4">
                A utilização de determinados links pode gerar comissão de
                afiliado para a Business Vision ou para o responsável pelo
                perfil que realizou a divulgação, sem necessariamente alterar
                o preço pago pelo consumidor.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white">
                6. Responsabilidades do usuário
              </h2>

              <p className="mt-4">
                O usuário compromete-se a utilizar os serviços de forma lícita,
                respeitando estes Termos, a legislação aplicável e as políticas
                das plataformas integradas.
              </p>

              <p className="mt-4">
                É responsabilidade do usuário manter suas credenciais seguras
                e informar imediatamente qualquer suspeita de acesso não
                autorizado.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white">
                7. Disponibilidade dos serviços
              </h2>

              <p className="mt-4">
                A Business Vision poderá realizar atualizações, manutenções,
                correções e melhorias em seus sistemas. Eventuais
                indisponibilidades também poderão ocorrer em razão de serviços
                ou plataformas de terceiros.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white">
                8. Proteção e tratamento de dados
              </h2>

              <p className="mt-4">
                O tratamento de dados pessoais realizado pela Business Vision
                observa a legislação aplicável e está detalhado em nossa
                Política de Privacidade.
              </p>

              <p className="mt-4">
                O usuário também poderá solicitar a exclusão de seus dados
                conforme as instruções disponibilizadas na página de Exclusão
                de Dados.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white">
                9. Alterações destes Termos
              </h2>

              <p className="mt-4">
                Estes Termos poderão ser atualizados para refletir mudanças nos
                serviços, integrações, requisitos legais ou procedimentos da
                Business Vision.
              </p>

              <p className="mt-4">
                A versão mais recente permanecerá disponível nesta página.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white">
                10. Contato
              </h2>

              <p className="mt-4">
                Para dúvidas relacionadas a estes Termos ou aos serviços da
                Business Vision:
              </p>

              <p className="mt-3">
                <a
                  href="mailto:milton@mbusinessvision.com.br"
                  className="font-semibold text-blue-400 hover:text-blue-300"
                >
                  milton@mbusinessvision.com.br
                </a>
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white">
                11. Identificação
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
