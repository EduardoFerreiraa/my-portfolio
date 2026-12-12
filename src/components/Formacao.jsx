function Formacao() {
  return (
    <section id="formacao" className="w-full">
      <div className="mt-30 mb-25 max-w-340 mx-auto">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-[#4ade80] font-mono">// 04 formação</p>
            <p className="mt-2 font-mono text-zinc-400">
              <span className="text-[#4ade80]">$ </span>git log --oneline
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between border border-[#1f2630] bg-[#0d1117] font-mono p-5 rounded-xl">
              <p className="font-black">
                <span className="text-yellow-500">7b2d04a</span> Full Stack Web
              </p>
              <p className="text-zinc-400">
                Udemy • <span>concluído</span>
              </p>
            </div>

            <div className="flex items-center border border-[#1f2630] bg-[#0d1117] font-mono p-5 gap-10 rounded-xl">
              <p className="font-black">
                <span className="text-yellow-500">a1f3c9e</span> Análise e
                Desenvolvimento de Sistemas
              </p>
              <p className="text-zinc-400">UNICESUMAR • em andamento</p>
            </div>

            <div className="flex items-center justify-between border border-[#1f2630] bg-[#0d1117] font-mono p-5 rounded-xl">
              <p className="font-black">
                <span className="text-yellow-500">8e3c12d</span> JavaScript e
                TypeScript
              </p>
              <p className="text-zinc-400">Udemy • em andamento</p>
            </div>

            <div className="flex items-center justify-between border border-[#1f2630] bg-[#0d1117] font-mono p-5 rounded-xl">
              <p className="font-black">
                <span className="text-yellow-500">e4c021b</span> Inglês completo
              </p>
              <p className="text-zinc-400">Udemy • em andamento</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Formacao;
