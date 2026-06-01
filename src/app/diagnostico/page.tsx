"use client";

import { useState } from "react";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

import {
  Users,
  BarChart3,
  Headset,
  BriefcaseBusiness,
  Workflow,
  CircleHelp,
  Clock,
  CheckCircle2,
} from "lucide-react";

const challenges = [
  {
    icon: Users,
    title: "Pessoas / RH",
    description: "Colaboradores, férias, documentos e solicitações.",
  },
  {
    icon: BarChart3,
    title: "Indicadores",
    description: "Dashboards, KPIs, metas e relatórios gerenciais.",
  },
  {
    icon: Headset,
    title: "Demandas",
    description: "Chamados, solicitações internas e acompanhamento.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Projetos",
    description: "Prazos, entregas, responsáveis e evolução.",
  },
  {
    icon: Workflow,
    title: "Processos",
    description: "Rotinas manuais, retrabalho e falta de padronização.",
  },
  {
    icon: CircleHelp,
    title: "Outro desafio",
    description: "Vamos entender o cenário e direcionar o melhor caminho.",
  },
];

const benefits = [
  "Gargalos operacionais",
  "Oportunidades de automação",
  "Necessidades de indicadores",
  "Possíveis ganhos de produtividade",
];

export default function DiagnosticoPage() {
  const [formData, setFormData] = useState({
    nome: "",
    empresa: "",
    email: "",
    whatsapp: "",
    segmento: "",
    colaboradores: "",
    observacao: "",
  });

  const [desafios, setDesafios] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  function handleChange(
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function toggleDesafio(title: string) {
    setDesafios((prev) =>
      prev.includes(title)
        ? prev.filter((item) => item !== title)
        : [...prev, title]
    );
  }

  async function handleSubmit() {
    setLoading(true);
    setSuccess(false);

    try {
      const response = await fetch("/api/diagnostico", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          desafios,
        }),
      });

      if (!response.ok) {
        throw new Error("Erro ao enviar diagnóstico.");
      }

      setSuccess(true);

      setFormData({
        nome: "",
        empresa: "",
        email: "",
        whatsapp: "",
        segmento: "",
        colaboradores: "",
        observacao: "",
      });

      setDesafios([]);
    } catch (error) {
      console.error(error);
      alert("Erro ao enviar diagnóstico. Tente novamente.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#061226] text-white">
      <Navbar />

      <section className="relative overflow-hidden px-8 pb-28 pt-40">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_right,rgba(37,99,235,0.22),transparent_42%)]" />

        <div className="relative mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div>
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.35em] text-cyan-400">
              Diagnóstico Estratégico
            </p>

            <h1 className="text-4xl font-bold leading-tight md:text-6xl">
              Vamos entender sua operação antes de propor uma solução.
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-300">
              Em poucos minutos, identificamos os principais pontos de atenção
              da sua empresa e indicamos quais frentes podem gerar mais
              controle, visibilidade e produtividade.
            </p>

            <div className="mt-10 rounded-3xl border border-blue-400/15 bg-[#0B1C39]/80 p-6">
              <div className="mb-5 flex items-center gap-3 text-cyan-300">
                <Clock size={22} />
                <span className="font-semibold">
                  Tempo estimado: 3 minutos
                </span>
              </div>

              <div className="grid gap-4">
                {benefits.map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="text-cyan-400" size={18} />
                    <span className="text-slate-300">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <form className="rounded-[32px] border border-blue-400/15 bg-[#0B1C39]/95 p-8 shadow-2xl shadow-black/30">
            <div className="mb-8">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
                Etapa 1
              </p>

              <h2 className="mt-3 text-2xl font-bold">
                Dados iniciais da empresa
              </h2>

              <p className="mt-2 text-sm text-slate-400">
                Essas informações ajudam a direcionar melhor a análise.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <input
                name="nome"
                value={formData.nome}
                onChange={handleChange}
                className="rounded-xl border border-blue-400/15 bg-[#061226] px-4 py-4 text-white outline-none placeholder:text-slate-500 focus:border-cyan-400/60"
                placeholder="Seu nome"
              />

              <input
                name="empresa"
                value={formData.empresa}
                onChange={handleChange}
                className="rounded-xl border border-blue-400/15 bg-[#061226] px-4 py-4 text-white outline-none placeholder:text-slate-500 focus:border-cyan-400/60"
                placeholder="Empresa"
              />

              <input
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="rounded-xl border border-blue-400/15 bg-[#061226] px-4 py-4 text-white outline-none placeholder:text-slate-500 focus:border-cyan-400/60"
                placeholder="E-mail corporativo"
              />

              <input
                name="whatsapp"
                value={formData.whatsapp}
                onChange={handleChange}
                className="rounded-xl border border-blue-400/15 bg-[#061226] px-4 py-4 text-white outline-none placeholder:text-slate-500 focus:border-cyan-400/60"
                placeholder="WhatsApp"
              />

              <select
                name="segmento"
                value={formData.segmento}
                onChange={handleChange}
                className="rounded-xl border border-blue-400/15 bg-[#061226] px-4 py-4 text-slate-400 outline-none focus:border-cyan-400/60"
              >
                <option value="">Segmento principal</option>
                <option value="Distribuição">Distribuição</option>
                <option value="Logística">Logística</option>
                <option value="Indústria">Indústria</option>
                <option value="Comércio">Comércio</option>
                <option value="Serviços">Serviços</option>
                <option value="Outro">Outro</option>
              </select>

              <select
                name="colaboradores"
                value={formData.colaboradores}
                onChange={handleChange}
                className="rounded-xl border border-blue-400/15 bg-[#061226] px-4 py-4 text-slate-400 outline-none focus:border-cyan-400/60"
              >
                <option value="">Quantidade de colaboradores</option>
                <option value="Até 20">Até 20</option>
                <option value="21 a 50">21 a 50</option>
                <option value="51 a 100">51 a 100</option>
                <option value="101 a 300">101 a 300</option>
                <option value="Acima de 300">Acima de 300</option>
              </select>
            </div>

            <div className="mt-10">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
                Etapa 2
              </p>

              <h2 className="mt-3 text-2xl font-bold">
                Onde está o principal gargalo?
              </h2>

              <p className="mt-2 text-sm text-slate-400">
                Selecione uma ou mais áreas que precisam de atenção.
              </p>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {challenges.map((item) => {
                  const Icon = item.icon;
                  const selected = desafios.includes(item.title);

                  return (
                    <label
                      key={item.title}
                      className={`group cursor-pointer rounded-2xl border p-5 transition ${
                        selected
                          ? "border-cyan-400/60 bg-[#102449]"
                          : "border-blue-400/15 bg-[#061226] hover:border-cyan-400/50 hover:bg-[#102449]"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={selected}
                        onChange={() => toggleDesafio(item.title)}
                        className="peer sr-only"
                      />

                      <div className="flex gap-4">
                        <div
                          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl transition ${
                            selected
                              ? "bg-cyan-400 text-[#061226]"
                              : "bg-blue-500/10 text-cyan-300"
                          }`}
                        >
                          <Icon size={24} />
                        </div>

                        <div>
                          <h3 className="font-bold text-white">
                            {item.title}
                          </h3>

                          <p className="mt-2 text-sm leading-6 text-slate-400">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="mt-8">
              <textarea
                name="observacao"
                value={formData.observacao}
                onChange={handleChange}
                className="min-h-32 w-full rounded-xl border border-blue-400/15 bg-[#061226] px-4 py-4 text-white outline-none placeholder:text-slate-500 focus:border-cyan-400/60"
                placeholder="Conte rapidamente o que está acontecendo hoje na operação..."
              />
            </div>

            <button
              type="button"
              onClick={handleSubmit}
              disabled={loading}
              className="mt-6 w-full rounded-xl bg-[#2563EB] px-8 py-4 font-bold text-white shadow-lg shadow-blue-900/30 hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Enviando..." : "Iniciar Análise Operacional"}
            </button>

            {success && (
              <p className="mt-4 rounded-xl border border-cyan-400/20 bg-cyan-400/10 px-4 py-3 text-center text-sm font-semibold text-cyan-300">
                Diagnóstico enviado com sucesso. Em breve entraremos em
                contato.
              </p>
            )}

            <p className="mt-4 text-center text-xs text-slate-500">
              As informações serão usadas apenas para avaliar o cenário inicial.
            </p>
          </form>
        </div>
      </section>

      <Footer />
    </main>
  );
}