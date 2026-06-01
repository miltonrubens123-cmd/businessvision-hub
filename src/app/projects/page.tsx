import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

import { ProductHero } from "@/components/product/ProductHero";
import { FeatureGrid } from "@/components/product/FeatureGrid";
import { DemoPanel } from "@/components/product/DemoPanel";
import { ProductCTA } from "@/components/product/ProductCTA";

import {
  BriefcaseBusiness,
  CalendarCheck,
  ListChecks,
  UsersRound,
  Milestone,
  TrendingUp,
} from "lucide-react";

const features = [
  {
    icon: BriefcaseBusiness,
    title: "Gestão de Projetos",
    text: "Organize iniciativas, objetivos, etapas e entregas em um único ambiente.",
  },
  {
    icon: CalendarCheck,
    title: "Prazos",
    text: "Acompanhe datas, vencimentos e evolução das atividades.",
  },
  {
    icon: ListChecks,
    title: "Etapas e Entregas",
    text: "Controle o andamento de cada fase do projeto com clareza.",
  },
  {
    icon: UsersRound,
    title: "Responsáveis",
    text: "Defina donos, participantes e áreas envolvidas em cada iniciativa.",
  },
  {
    icon: Milestone,
    title: "Marcos",
    text: "Monitore pontos críticos, entregas importantes e decisões do projeto.",
  },
  {
    icon: TrendingUp,
    title: "Evolução",
    text: "Visualize progresso, riscos e status executivo dos projetos.",
  },
];

const metrics = [
  { label: "Projetos ativos", value: "12" },
  { label: "Entregas abertas", value: "36" },
  { label: "No prazo", value: "91%" },
  { label: "Concluídos", value: "48" },
];

const movements = [
  "Nova etapa adicionada ao projeto de implantação",
  "Entrega aprovada pelo responsável operacional",
  "Prazo atualizado para acompanhamento executivo",
];

export default function ProjectsPage() {
  return (
    <main className="bg-[#061226] text-white">
      <Navbar />

      <ProductHero
        eyebrow="Business Vision Projects"
        title="Projetos acompanhados do planejamento à execução."
        description="Controle iniciativas estratégicas, etapas, responsáveis, prazos e entregas com uma visão clara da evolução dos projetos."
      >
        <DemoPanel
          title="Painel de Projetos"
          subtitle="Gestão Executiva"
          metrics={metrics}
          movements={movements}
        />
      </ProductHero>

      <FeatureGrid
        eyebrow="Funcionalidades"
        title="Mais previsibilidade para iniciativas, entregas e decisões."
        features={features}
      />

      <ProductCTA
        eyebrow="Próximo Passo"
        title="Seus projetos estão visíveis para quem precisa decidir?"
        description="Solicite uma demonstração e veja como acompanhar iniciativas com mais clareza, responsabilidade e previsibilidade."
        buttonText="Solicitar Demonstração"
      />

      <Footer />
    </main>
  );
}
