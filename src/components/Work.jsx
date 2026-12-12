function Work() {
  return (
    <section
      id="work"
      className="w-full border-t border-b border-[#222b38]/40 bg-[#0a0d12]/40"
    >
      <div className="mt-30 mb-25 max-w-340 mx-auto">
        <div className="font-mono">
          <p className="text-[#4ade80]">// 05 como eu trabalho</p>
          <p>
            <span className="text-[#4ade80]">$</span> ./processo --passos
          </p>
        </div>
        <div className="mt-12 flex items-center justify-start gap-6">
          <div className="p-7 border border-[#1f2630] rounded-xl font-mono">
            <p className="text-[#4ade80] text-3xl font-bold">01</p>
            <h3 className="mt-2 text-xl">Entender o problema</h3>
            <p className="text-zinc-400 mt-4 font-sans">
              Antes de abrir o editor, defino quem vai usar e o que precisa
              resolver.
            </p>
          </div>

          <div className="p-7 border border-[#1f2630] rounded-xl font-mono">
            <p className="text-[#4ade80] text-3xl font-bold">02</p>
            <h3 className="mt-2 text-xl">Desenhar a interface</h3>
            <p className="text-zinc-400 mt-4 font-sans">
              Começo pelas telas: layout limpo, objetivo e que funciona bem no
              celular.
            </p>
          </div>

          <div className="p-7 border border-[#1f2630] rounded-xl font-mono">
            <p className="text-[#4ade80] text-3xl font-bold">03</p>
            <h3 className="mt-2 text-xl">Codar e evoluir</h3>
            <p className="text-zinc-400 mt-4 font-sans">
              Levo para o código, versiono no GitHub e melhoro a cada nova
              ideia.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Work;
