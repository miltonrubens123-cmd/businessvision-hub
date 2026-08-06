import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";

const CONTACT_EMAIL = "milton.rubens123@gmail.com";

export const metadata = {
  title: "Política de Privacidade | Business Vision",
  description:
    "Política de Privacidade da Business Vision e de suas plataformas digitais.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-[#061226] text-slate-200">
      <Navbar />

      <section className="px-6 py-20 sm:px-8">
        <div className="mx-auto max-w-4xl">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
            Business Vision
          </p>

          <h1 className="mt-4 text-4xl font-bold text-white sm:text-5xl">
            Política de Privacidade
          </h1>

          <p className="mt-5 text-slate-400">
            Última atualização: 6 de agosto de 2026.
          </p>

          <div className="mt-12 space-y-10 leading-7 text-slate-300">
            <section>
              <h2 className="text-2xl font-semibold text-white">
                1. Identificação do controlador
              </h2>

              <div className="mt-4 space-y-1">
                <p>
                  <strong>Marca:</strong> Business Vision — Consultoria e
                  Tecnologia
                </p>
                <p>
                  <strong>Razão social:</strong> 59.612.982 MILTON RUBENS
                  COSTA PINTO
                </p>
                <p>
                  <strong>CNPJ:</strong> 59.612.982/0001-15
                </p>
                <p>
                  <strong>Localização:</strong> Santarém, Pará, Brasil
                </p>
                <p>
                  <strong>Contato:</strong>{" "}
                  <a
                    className="text-blue-400 hover:text-blue-300"
                    href={`mailto:${CONTACT_EMAIL}`}
                  >
                    {CONTACT_EMAIL}
                  </a>
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white">
                2. Aplicação desta política
              </h2>

              <p className="mt-4">
                Esta Política de Privacidade aplica-se ao site da Business
                Vision, às suas plataformas digitais e às integrações
                utilizadas para gerenciamento de contas profissionais,
                conteúdos, comentários e interações no Instagram.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white">
                3. Dados que podem ser tratados
              </h2>

              <p className="mt-4">
                Conforme a funcionalidade utilizada e as permissões
                concedidas, poderemos tratar:
              </p>

              <ul className="mt-4 list-disc space-y-2 pl-6">
                <li>
                  identificação da conta profissional do Instagram, como
                  ID, nome de usuário e tipo da conta;
                </li>
                <li>
                  informações sobre publicações realizadas pela plataforma,
                  incluindo identificadores de mídia, legendas, datas e
                  status;
                </li>
                <li>
                  comentários e interações recebidas nas publicações,
                  incluindo identificador, nome de usuário, texto e data;
                </li>
                <li>
                  tokens de acesso e credenciais técnicas necessárias à
                  integração, armazenados com medidas de proteção;
                </li>
                <li>
                  registros técnicos, como data, horário, status de
                  processamento e eventuais erros;
                </li>
                <li>
                  informações fornecidas voluntariamente em formulários,
                  solicitações de contato ou atendimento.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white">
                4. Finalidades do tratamento
              </h2>

              <p className="mt-4">
                Os dados são tratados para:
              </p>

              <ul className="mt-4 list-disc space-y-2 pl-6">
                <li>
                  conectar e gerenciar contas profissionais autorizadas;
                </li>
                <li>
                  criar, agendar e publicar conteúdos autorizados;
                </li>
                <li>
                  identificar e processar comentários recebidos;
                </li>
                <li>
                  enviar respostas privadas relacionadas à solicitação
                  realizada pelo próprio usuário;
                </li>
                <li>
                  manter histórico, rastreabilidade, segurança e prevenção
                  de respostas duplicadas;
                </li>
                <li>
                  prestar suporte, corrigir falhas e aprimorar os serviços;
                </li>
                <li>
                  cumprir obrigações legais, regulatórias e contratuais.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white">
                5. Integração com a Meta e o Instagram
              </h2>

              <p className="mt-4">
                O acesso aos dados do Instagram ocorre mediante autorização
                da conta profissional e de acordo com as permissões
                concedidas à aplicação. O usuário pode revisar ou revogar
                esse acesso nas configurações de aplicativos e sites da
                plataforma correspondente.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white">
                6. Compartilhamento de dados
              </h2>

              <p className="mt-4">
                Os dados podem ser processados por fornecedores de
                infraestrutura, hospedagem, banco de dados e serviços
                técnicos necessários à operação. O compartilhamento será
                limitado ao necessário para a execução dos serviços, para o
                cumprimento de obrigações legais ou mediante autorização.
              </p>

              <p className="mt-4">
                A Business Vision não vende dados pessoais.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white">
                7. Armazenamento e segurança
              </h2>

              <p className="mt-4">
                Adotamos medidas técnicas e administrativas destinadas a
                proteger os dados contra acesso não autorizado, perda,
                alteração, divulgação ou tratamento inadequado. Tokens e
                credenciais de integração são armazenados de forma
                protegida e não são exibidos publicamente.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white">
                8. Retenção e exclusão
              </h2>

              <p className="mt-4">
                Os dados serão mantidos pelo período necessário ao
                funcionamento da plataforma, ao atendimento das finalidades
                descritas nesta política, ao cumprimento de obrigações
                legais ou à defesa de direitos.
              </p>

              <p className="mt-4">
                O titular poderá solicitar a exclusão de seus dados pelo
                e-mail{" "}
                <a
                  className="text-blue-400 hover:text-blue-300"
                  href={`mailto:${CONTACT_EMAIL}`}
                >
                  {CONTACT_EMAIL}
                </a>
                . A solicitação poderá exigir confirmação de identidade para
                evitar exclusões indevidas.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white">
                9. Direitos do titular
              </h2>

              <p className="mt-4">
                Nos termos da legislação aplicável, o titular poderá
                solicitar confirmação da existência de tratamento, acesso,
                correção, anonimização, bloqueio, eliminação, informações
                sobre compartilhamento, oposição ao tratamento e revogação
                do consentimento, quando aplicável.
              </p>

              <p className="mt-4">
                As solicitações são gratuitas e devem ser encaminhadas ao
                contato indicado nesta política.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white">
                10. Cookies e registros técnicos
              </h2>

              <p className="mt-4">
                O site e as plataformas podem utilizar cookies estritamente
                necessários, registros de acesso e tecnologias equivalentes
                para funcionamento, segurança, autenticação e diagnóstico
                de falhas.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white">
                11. Alterações desta política
              </h2>

              <p className="mt-4">
                Esta política poderá ser atualizada para refletir mudanças
                nos serviços, integrações ou requisitos legais. A versão
                vigente permanecerá disponível nesta página, acompanhada da
                data de atualização.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-white">
                12. Contato
              </h2>

              <p className="mt-4">
                Dúvidas, solicitações ou pedidos relacionados à privacidade
                e à proteção de dados podem ser enviados para:
              </p>

              <p className="mt-3">
                <a
                  className="font-semibold text-blue-400 hover:text-blue-300"
                  href={`mailto:${CONTACT_EMAIL}`}
                >
                  {CONTACT_EMAIL}
                </a>
              </p>
            </section>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
