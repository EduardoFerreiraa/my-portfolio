function Formacao() {
  return (
    <section id="formacao" className="w-full">
      <div className="mt-30 mb-25 max-w-360 mx-auto max-sm:px-6 sm:px-10">
        <div className="flex items-start justify-between max-sm:flex-col">
          <div>
            <p className="text-[#4ade80] font-mono max-sm:text-sm">// 04 formação</p>
            <p className="mt-2 font-mono text-zinc-400 max-sm:text-sm">
              <span className="text-[#4ade80]">$ </span>git log --oneline
            </p>
          </div>
          <div className="flex flex-col gap-4 max-sm:mt-10 max-sm:w-full">
            <div className="flex items-center justify-between border border-[#1f2630] bg-[#0d1117] font-mono p-5 rounded-xl max-sm:flex-col max-sm:gap-4 max-sm:items-start">
              <p className="font-black">
                <span className="text-yellow-500 max-sm:text-sm">7b2d04a</span>{" "}
                Full Stack Web
              </p>
              <p className="text-zinc-400 text-sm">
                Udemy • <span>concluído</span>
              </p>
            </div>

            <div className="flex items-center justify-between border border-[#1f2630] bg-[#0d1117] font-mono p-5 gap-10 rounded-xl max-sm:flex-col max-sm:gap-4 max-sm:items-start">
              <p className="font-black max-sm:text-sm max-sm:flex max-sm:flex-col max-sm:gap-2">
                <span className="text-yellow-500">a1f3c9e</span> Análise e
                Desenvolvimento de Sistemas
              </p>
              <p className="text-zinc-400 text-sm">UNICESUMAR • em andamento</p>
            </div>

            <div className="flex items-center justify-between border border-[#1f2630] bg-[#0d1117] font-mono p-5 rounded-xl max-sm:flex-col max-sm:gap-4 max-sm:items-start">
              <p className="font-black max-sm:text-sm max-sm:flex max-sm:flex-col max-sm:gap-2">
                <span className="text-yellow-500">8e3c12d</span> JavaScript e
                TypeScript
              </p>
              <p className="text-zinc-400 text-sm">Udemy • em andamento</p>
            </div>

            <div className="flex items-center justify-between border border-[#1f2630] bg-[#0d1117] font-mono p-5 rounded-xl max-sm:flex-col max-sm:gap-4 max-sm:items-start">
              <p className="font-black max-sm:text-sm max-sm:flex max-sm:flex-col max-sm:gap-2">
                <span className="text-yellow-500">e4c021b</span> Inglês completo
              </p>
              <p className="text-zinc-400 text-sm">Udemy • em andamento</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Formacao;
