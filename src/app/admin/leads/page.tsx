import { prisma } from "@/lib/prisma";

export default async function LeadsPage() {
  const leads = await prisma.diagnostico.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <main className="min-h-screen bg-[#061226] p-10 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10">
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-400">
            Business Vision
          </p>

          <h1 className="mt-3 text-4xl font-bold">
            Central de Leads
          </h1>
        </div>

        <div className="overflow-hidden rounded-3xl border border-blue-400/15 bg-[#0B1C39]">
          <table className="w-full">
            <thead>
              <tr className="border-b border-blue-400/15">
                <th className="p-5 text-left">Empresa</th>
                <th className="p-5 text-left">Contato</th>
                <th className="p-5 text-left">Segmento</th>
                <th className="p-5 text-left">E-mail</th>
                <th className="p-5 text-left">Status</th>
              </tr>
            </thead>

            <tbody>
              {leads.map((lead) => (
                <tr
                  key={lead.id}
                  className="border-b border-blue-400/10"
                >
                  <td className="p-5">{lead.empresa}</td>
                  <td className="p-5">{lead.nome}</td>
                  <td className="p-5">{lead.segmento}</td>
                  <td className="p-5">{lead.email}</td>
                  <td className="p-5">
                    <span className="rounded-full bg-cyan-400/10 px-3 py-1 text-sm text-cyan-300">
                      {lead.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}