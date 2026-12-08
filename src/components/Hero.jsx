function Hero() {
  const styleButtonTerminal =
    "cursor-pointer border py-3 px-3.5 border-[#222b38] text-[#aab5c5] rounded-xl transform-all duration-150 hover:border-[#4ade80] hover:bg-[#4ade80]/10 hover:text-[#4ade80]";

  return (
    <section
      id="topo"
      className="flex justify-between items-start mx-auto max-w-340 h-[80vh] mt-35 font-mono"
    >
      <div className="min-w-0 flex-1 basis-120">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3 bg-[#4ade80]/5 border border-[#4ade80]/20 px-3 py-2 rounded-4xl">
            <div className="bg-[#4ade80] w-3 h-3 rounded-4xl"></div>
            <h1 className="text-[#4ade80]">disponível para oportunidades</h1>
          </div>
        </div>
        <div className="mt-8">
          <p className="text-[#8b97a8]">
            <span className="text-[#4ade80]">$</span> whoami
          </p>

          <div className="flex items-end mt-6 h-50">
            <h1 className="text-8xl text-white font-black w-116.25">
              Eduardo Ferreira
            </h1>
            <div className="w-14 h-25 bg-[#4ade80] animate-blink"></div>
          </div>
          <p className="mt-10 max-w-140 leading-8 text-[20px] font-sans">
            Desenvolvedor Full Stack em formação. Construo soluções web
            completas, unindo interfaces modernas e backends robustos para
            resolver problemas reais.
          </p>

          <div className="flex items-center mt-8 gap-3">
            <a
              href="#"
              className="text-black border bg-[#4ade80] p-4 rounded-xl"
            >
              ./ver-projetos →
            </a>
            <a
              href="#"
              className="border border-[#2a3442] p-4 rounded-xl transform-all duration-150 hover:bg-[#4ade80] hover:text-black hover:border-transparent"
            >
              github ↗
            </a>
            <a
              href="#"
              className="border border-[#2a3442] p-4 rounded-xl transform-all duration-150 hover:bg-[#4ade80] hover:text-black hover:border-transparent"
            >
              linkedin ↗
            </a>
          </div>

          <div className="flex items-center mt-8 gap-8">
            <p className="text-[#aab5c5]">
              <span className="text-[#7dd3fc]">local </span>Uberlândia, MG
            </p>
            <p className="text-[#aab5c5] uppercase">
              <span className="text-[#7dd3fc] lowercase">curso </span>Ads -
              Unicesumar
            </p>
            <p className="text-[#aab5c5]">
              <span className="text-[#7dd3fc]">extra </span>Full Stack Web
            </p>
          </div>
        </div>
      </div>
      <div className="mt-6 w-full max-w-160 h-130 flex-10 border border-[#222b38] bg-[#0a0d12] rounded-2xl">
        <div className="flex items-center gap-2 p-4 border-b border-[#222b38] bg-[#10151d] rounded-t-2xl">
          <div className="bg-[#ff5f57] w-4 h-4 rounded-4xl"></div>
          <div className="bg-[#febc2e] w-4 h-4 rounded-4xl"></div>
          <div className="bg-[#28c840] w-4 h-4 rounded-4xl"></div>
          <p className="ml-2 text-[#aab5c5]">eduardo@-pc: ~$</p>
        </div>
        <div className="flex items-center p-5 gap-3">
          <button className={styleButtonTerminal}>sobre</button>
          <button className={styleButtonTerminal}>skills</button>
          <button className={styleButtonTerminal}>projetos</button>
          <button className={styleButtonTerminal}>contato</button>
        </div>
        <div className="px-5">
          <p className="mt-2 text-[#aab5c5]">
            <span className="text-[#4ade80]">$</span> cat
          </p>
        </div>
      </div>
    </section>
  );
}

export default Hero;
