import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

import { ProductHero } from "@/components/product/ProductHero";
import { FeatureGrid } from "@/components/product/FeatureGrid";
import { DemoPanel } from "@/components/product/DemoPanel";
import { ProductCTA } from "@/components/product/ProductCTA";

import {
  Workflow,
  Repeat,
  Bot,
  Link2,
  ClipboardCheck,
  Gauge,
} from "lucide-react";

const features = [
  {
    icon: Workflow,
    title: "Fluxos Automatizados",
    text: "Transforme rotinas manuais em fluxos estruturados e rastreáveis.",
  },
  {
    icon: Repeat,
    title: "Redução de Retrabalho",
    text: "Automatize tarefas repetitivas e diminua falhas operacionais.",
  },
  {
    icon: Bot,
    title: "Rotinas Inteligentes",
    text: "Crie processos que executam ações, notificações e validações automaticamente.",
  },
  {
    icon: Link2,
    title: "Integrações",
    text: "Conecte ferramentas, planilhas, bancos de dados e sistemas internos.",
  },
  {
    icon: ClipboardCheck,
    title: "Aprovações",
    text: "Estruture fluxos de aprovação com responsáveis, status e histórico.",
  },
  {
    icon: Gauge,
    title: "Monitoramento",
    text: "Acompanhe execuções, gargalos e resultados dos processos automatizados.",
  },
];

const metrics = [
  { label: "Fluxos ativos", value: "18" },
  { label: "Rotinas executadas", value: "1.2k" },
  { label: "Horas economizadas", value: "86h" },
  { label: "Falhas reduzidas", value: "42%" },
];

const movements = [
  "Fluxo de aprovação executado automaticamente",
  "Relatório diário enviado para liderança",
  "Integração com base operacional concluída",
];

export default function AutomationsPage() {
  return (
    <main className="bg-[#061226] text-white">
      <Navbar />

      <ProductHero
        eyebrow="Business Vision Automations"
        title="Automatize processos e reduza o esforço manual da operação."
        description="Criamos fluxos, integrações e rotinas inteligentes para eliminar retrabalho, acelerar aprovações e dar mais previsibilidade aos processos internos."
      >
        <DemoPanel
          title="Central de Automações"
          subtitle="Painel de Processos"
          metrics={metrics}
          movements={movements}
        />
      </ProductHero>

      <FeatureGrid
        eyebrow="Funcionalidades"
        title="Processos mais rápidos, padronizados e rastreáveis."
        features={features}
      />

      <ProductCTA
        eyebrow="Próximo Passo"
        title="Quais processos da sua empresa ainda dependem de controles manuais?"
        description="Solicite um diagnóstico e identifique quais rotinas podem ser automatizadas para reduzir retrabalho, falhas e tempo operacional."
        buttonText="Solicitar Diagnóstico"
      />

      <Footer />
    </main>
  );
}