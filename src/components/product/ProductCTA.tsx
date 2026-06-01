type ProductCTAProps = {
  eyebrow: string;
  title: string;
  description: string;
  buttonText?: string;
};

export function ProductCTA({
  eyebrow,
  title,
  description,
  buttonText = "Solicitar demonstração",
}: ProductCTAProps) {
  return (
    <section className="bg-[#061226] px-8 py-28">
      <div className="mx-auto max-w-6xl rounded-[40px] border border-blue-400/15 bg-[#0B1C39] p-12 text-center">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-cyan-400">
          {eyebrow}
        </p>

        <h2 className="text-4xl font-bold md:text-5xl">{title}</h2>

        <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-400">
          {description}
        </p>

        <button className="mt-10 rounded-xl bg-[#2563EB] px-8 py-4 font-bold text-white hover:bg-[#1D4ED8]">
          {buttonText}
        </button>
      </div>
    </section>
  );
}