import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    const data = await request.json();

    const diagnostico = await prisma.diagnostico.create({
      data: {
        nome: data.nome,
        empresa: data.empresa,
        email: data.email,
        whatsapp: data.whatsapp || null,
        segmento: data.segmento || null,
        colaboradores: data.colaboradores || null,
        desafios: data.desafios || [],
        observacao: data.observacao || null,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Diagnóstico recebido com sucesso.",
        data: diagnostico,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Erro ao salvar diagnóstico:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Erro ao salvar diagnóstico.",
      },
      { status: 500 }
    );
  }
}