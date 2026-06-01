import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

import { ProductHero } from "@/components/product/ProductHero";
import { FeatureGrid } from "@/components/product/FeatureGrid";
import { DemoPanel } from "@/components/product/DemoPanel";
import { ProductCTA } from "@/components/product/ProductCTA";

import {
  Users,
  CalendarDays,
  FileText,
  ClipboardCheck,
  BarChart3,
  ShieldCheck,
} from "lucide-react";

const features = [
  {
    icon: Users,
    title: "Colaboradores",
    text: "Cadastro, histórico, cargos e estrutura organizacional.",
  },
  {
    icon: CalendarDays,
    title: "Férias e Escalas",
    text: "Controle de períodos, programação e acompanhamento da equipe.",
  },
  {
    icon: FileText,
    title: "Documentos",
    text: "Centralização de arquivos, registros e documentos internos.",
  },
  {
    icon: ClipboardCheck,
    title: "Solicitações",
    text: "Fluxos internos, aprovações e histórico de movimentações.",
  },
  {
    icon: BarChart3,
    title: "Indicadores",
    text: "Visão executiva de pessoas, pendências e produtividade.",
  },
  {
    icon: ShieldCheck,
    title: "Governança",
    text: "Controle de acesso, rastreabilidade e segurança das informações.",
  },
];

const metrics = [
  {
    label: "Colaboradores",
    value: "128",
  },
  {
    label: "Solicitações",
    value: "14",
  },
  {
    label: "Férias",
    value: "22",
  },
  {
    label: "Pendências",
    value: "07",
  },
];

const movements = [
  "Solicitação de férias enviada para aprovação",
  "Documento admissional anexado ao colaborador",
  "Novo colaborador vinculado ao setor comercial",
];

export default function RHPage() {
  return (
    <main className="bg-[#061226] text-white">
      <Navbar />

      <ProductHero
        eyebrow="Business Vision RH"
        title="Gestão de pessoas com controle, clareza e segurança."
        description="Centralize colaboradores, férias, documentos, solicitações e indicadores em uma única plataforma corporativa."
      >
        <DemoPanel
          title="Visão Executiva"
          subtitle="Painel RH"
          metrics={metrics}
          movements={movements}
        />
      </ProductHero>

      <FeatureGrid
        eyebrow="Funcionalidades"
        title="Tudo que o RH precisa para sair das planilhas."
        features={features}
      />

      <ProductCTA
        eyebrow="Próximo Passo"
        title="Quer conhecer o Business Vision RH?"
        description="Solicite uma demonstração e veja como sua empresa pode ganhar mais controle, organização e visibilidade na gestão de pessoas."
        buttonText="Solicitar Demonstração"
      />

      <Footer />
    </main>
  );
}