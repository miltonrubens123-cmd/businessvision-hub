import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

import { ProductHero } from "@/components/product/ProductHero";
import { FeatureGrid } from "@/components/product/FeatureGrid";
import { DemoPanel } from "@/components/product/DemoPanel";
import { ProductCTA } from "@/components/product/ProductCTA";

import {
  Headset,
  Clock,
  ClipboardList,
  History,
  UsersRound,
  ShieldCheck,
} from "lucide-react";

const features = [
  {
    icon: Headset,
    title: "Central de Chamados",
    text: "Organize solicitações internas e externas em um único ambiente.",
  },
  {
    icon: Clock,
    title: "Controle de SLA",
    text: "Acompanhe prazos, prioridades e tempo de atendimento.",
  },
  {
    icon: ClipboardList,
    title: "Gestão de Demandas",
    text: "Classifique, acompanhe e priorize solicitações operacionais.",
  },
  {
    icon: History,
    title: "Histórico Completo",
    text: "Mantenha rastreabilidade das solicitações, responsáveis e tratativas.",
  },
  {
    icon: UsersRound,
    title: "Responsáveis",
    text: "Distribua demandas por equipe, setor ou responsável direto.",
  },
  {
    icon: ShieldCheck,
    title: "Governança",
    text: "Mais controle sobre solicitações, permissões e acompanhamento.",
  },
];

const metrics = [
  { label: "Chamados abertos", value: "32" },
  { label: "Em andamento", value: "11" },
  { label: "SLA atendido", value: "94%" },
  { label: "Concluídos", value: "128" },
];

const movements = [
  "Chamado financeiro atribuído ao responsável",
  "Solicitação operacional marcada como urgente",
  "Atendimento concluído dentro do SLA",
];

export default function ServicePage() {
  return (
    <main className="bg-[#061226] text-white">
      <Navbar />

      <ProductHero
        eyebrow="Business Vision Service"
        title="Demandas organizadas. Atendimentos rastreáveis."
        description="Centralize chamados, solicitações, prazos e responsáveis para reduzir perdas de informação e melhorar o acompanhamento da operação."
      >
        <DemoPanel
          title="Central de Atendimento"
          subtitle="Painel Service"
          metrics={metrics}
          movements={movements}
        />
      </ProductHero>

      <FeatureGrid
        eyebrow="Funcionalidades"
        title="Controle completo sobre solicitações e demandas operacionais."
        features={features}
      />

      <ProductCTA
        eyebrow="Próximo Passo"
        title="Sua empresa ainda controla demandas por mensagens e planilhas?"
        description="Solicite uma demonstração e veja como estruturar uma central de chamados com histórico, prazos e responsáveis."
        buttonText="Solicitar Demonstração"
      />

      <div className="mx-auto mt-10 max-w-7xl border-t border-white/5 pt-6 text-xs">
        © {new Date().getFullYear()} Business Vision. Todos os direitos reservados.
      </div>

      <div className="mx-auto mt-4 max-w-7xl text-xs leading-relaxed">
        <p>Business Vision — Consultoria e Tecnologia</p>
        <p>Razão social: 59.612.982 MILTON RUBENS COSTA PINTO</p>
        <p>CNPJ: 59.612.982/0001-15</p>
        <p>Santarém – Pará – Brasil</p>
      </div>
    </footer>
    </main>
  );
}
