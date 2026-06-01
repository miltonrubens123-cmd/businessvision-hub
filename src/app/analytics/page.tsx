import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

import { ProductHero } from "@/components/product/ProductHero";
import { FeatureGrid } from "@/components/product/FeatureGrid";
import { DemoPanel } from "@/components/product/DemoPanel";
import { ProductCTA } from "@/components/product/ProductCTA";

import {
  BarChart3,
  LineChart,
  Gauge,
  Database,
  FileBarChart,
  BellRing,
} from "lucide-react";

const features = [
  {
    icon: BarChart3,
    title: "Dashboards Executivos",
    text: "Painéis visuais para acompanhar resultados, metas e indicadores críticos.",
  },
  {
    icon: Gauge,
    title: "KPIs Operacionais",
    text: "Indicadores estruturados para medir performance e orientar decisões.",
  },
  {
    icon: LineChart,
    title: "Análise de Tendências",
    text: "Identificação de variações, evolução histórica e padrões de desempenho.",
  },
  {
    icon: Database,
    title: "Dados Centralizados",
    text: "Organização de informações dispersas em uma visão única e confiável.",
  },
  {
    icon: FileBarChart,
    title: "Relatórios Gerenciais",
    text: "Relatórios claros para acompanhamento tático, operacional e executivo.",
  },
  {
    icon: BellRing,
    title: "Alertas e Monitoramento",
    text: "Acompanhamento contínuo de pontos críticos e desvios operacionais.",
  },
];

const metrics = [
  { label: "Dashboards", value: "24" },
  { label: "Indicadores", value: "86" },
  { label: "Fontes de dados", value: "12" },
  { label: "Atualizações", value: "Diárias" },
];

const movements = [
  "Indicador comercial atualizado automaticamente",
  "Nova visão executiva publicada para diretoria",
  "Relatório operacional consolidado com sucesso",
];

export default function AnalyticsPage() {
  return (
    <main className="bg-[#061226] text-white">
      <Navbar />

      <ProductHero
        eyebrow="Business Vision Analytics"
        title="Transforme dados dispersos em decisões claras."
        description="Dashboards, KPIs e relatórios gerenciais para empresas que precisam enxergar a operação com precisão e agir com mais velocidade."
      >
        <DemoPanel
          title="Central de Indicadores"
          subtitle="Painel Analytics"
          metrics={metrics}
          movements={movements}
        />
      </ProductHero>

      <FeatureGrid
        eyebrow="Funcionalidades"
        title="Visibilidade executiva para decisões mais rápidas."
        features={features}
      />

      <ProductCTA
        eyebrow="Próximo Passo"
        title="Quer transformar seus dados em gestão real?"
        description="Solicite um diagnóstico e identifique quais indicadores podem melhorar o controle e a performance da sua empresa."
        buttonText="Solicitar Diagnóstico"
      />

      <Footer />
    </main>
  );
}