import { useState } from "react";

const abas = {
  sobre: {
    comando: "cat sobre.md",
    linhas: [
      ["nome", "Eduardo Ferreira"],
      ["cargo", "Desenvolvedor Full Stack em formação"],
      ["local", "Uberlândia, MG"],
      ["formacao", "ADS · UNICESUMAR (cursando)"],
      ["foco", "React (em estudo), Node.js e Express"],
      ["status", "Aberto a oportunidades"],
    ],
  },
  skills: {
    comando: "cat skills.json",
    linhas: [
      ["front-end", "React, JavaScript, HTML5, CSS3, Tailwind"],
      ["back-end", "Node.js, Express"],
      ["database", "PostgreSQL, SQL"],
      ["tools", "Git, GitHub, Linux"],
    ],
  },
  projetos: {
    comando: "ls projetos/",
    linhas: [
      ["stockflow", "controle de estoque"],
      ["gestao-clientes", "CRUD de clientes"],
      ["agendamento", "em breve"],
    ],
  },
  contato: {
    comando: "cat contato.txt",
    linhas: [
      ["email", "eduardoferreiraalmeida20@gmail.com"],
      ["github", "github.com/EduardoFerreiraa"],
      ["linkedin", "linkedin.com/in/eduardo-ferreira-455376262"],
    ],
  },
};

function Hero() {
  const [ativa, setAtiva] = useState("sobre");
  const conteudo = abas[ativa];

  const styleButtonTerminal =
    "cursor-pointer border rounded-xl py-3 px-3.5 transition-all duration-150 max-sm:py-2.5 max-sm:px-3 max-sm:text-[14px]";

  const botaoInativo =
    "border-[#222b38] text-[#aab5c5] hover:border-[#4ade80] hover:bg-[#4ade80]/10 hover:text-[#4ade80]";

  const botaoAtivo = "border-[#4ade80] bg-[#4ade80]/10 text-[#4ade80]";

  return (
    <section
      id="topo"
      className="flex justify-between items-start mx-auto max-w-360 mt-35 mb-45  font-mono max-sm:flex-col max-sm:px-6 max-sm:mt-25 max-sm:mb-30 sm:px-10"
    >
      <div className="min-w-0 flex-1 basis-130">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3 bg-[#4ade80]/5 border border-[#4ade80]/20 px-3 py-2 rounded-4xl">
            <div className="bg-[#4ade80] w-3 h-3 rounded-4xl"></div>
            <h1 className="text-[#4ade80] max-sm:text-sm">
              disponível para oportunidades
            </h1>
          </div>
        </div>
        <div className="mt-8">
          <p className="text-[#8b97a8]">
            <span className="text-[#4ade80]">$</span> whoami
          </p>

          <div className="flex items-end mt-6">
            <h1 className="text-8xl text-white font-black w-116.25 max-sm:w-60 max-sm:text-5xl">
              Eduardo Ferreira
            </h1>
            <div className="w-10 h-20 bg-[#4ade80] animate-blink max-sm:w-6 max-sm:h-12"></div>
          </div>
          <p className="text-[#8b97a8] mt-10 max-w-140 leading-8 text-[20px] font-sans max-sm:text-[18px] sm:max-w-130">
            Desenvolvedor Full Stack em formação. Construo soluções web
            completas, unindo interfaces modernas e backends robustos para
            resolver problemas reais.
          </p>

          <div className="flex flex-wrap items-center mt-8 gap-3">
            <a
              href="#projetos"
              className="text-black border bg-[#4ade80] p-4 font-bold rounded-xl max-sm:p-3"
            >
              ./ver-projetos →
            </a>
            <a
              href="https://github.com/EduardoFerreiraa"
              target="_blank"
              className="border border-[#2a3442] p-4 rounded-xl transform-all duration-150 hover:bg-[#4ade80] hover:text-black hover:border-transparent max-sm:p-3"
            >
              github ↗
            </a>
            <a
              href="https://www.linkedin.com/in/eduardo-ferreira-011a9435b/"
              target="_blank"
              className="border border-[#2a3442] p-4 rounded-xl transform-all duration-150 hover:bg-[#4ade80] hover:text-black hover:border-transparent max-sm:p-3"
            >
              linkedin ↗
            </a>
          </div>

          <div className="flex flex-wrap items-center mt-8 gap-8 max-sm:gap-6">
            <p className="text-[#aab5c5] max-sm:text-sm">
              <span className="text-[#7dd3fc]">local </span>Uberlândia, MG
            </p>
            <p className="text-[#aab5c5] uppercase max-sm:text-sm">
              <span className="text-[#7dd3fc] lowercase">curso </span>Ads -
              Unicesumar
            </p>
            <p className="text-[#aab5c5] max-sm:text-sm">
              <span className="text-[#7dd3fc]">extra </span>Full Stack Web
            </p>
          </div>
        </div>
      </div>
      <div className="mt-6 w-full flex-10 max-w-160 h-130 border border-[#222b38] bg-[#0a0d12] rounded-2xl max-sm:mt-8 max-sm:h-145 max-sm:flex-none">
        <div className="flex items-center gap-2 p-4 border-b border-[#222b38] bg-[#10151d] rounded-t-2xl">
          <div className="bg-[#ff5f57] w-4 h-4 rounded-4xl max-sm:w-3 max-sm:h-3"></div>
          <div className="bg-[#febc2e] w-4 h-4 rounded-4xl max-sm:w-3 max-sm:h-3"></div>
          <div className="bg-[#28c840] w-4 h-4 rounded-4xl max-sm:w-3 max-sm:h-3"></div>
          <p className="ml-2 text-[#8b97a8] max-sm:text-sm">eduardo@-pc: ~$</p>
        </div>
        <div className="flex flex-wrap items-center p-5 gap-3">
          {Object.keys(abas).map((nome) => (
            <button
              key={nome}
              type="button"
              onClick={() => setAtiva(nome)}
              className={`${styleButtonTerminal} ${ativa === nome ? botaoAtivo : botaoInativo}`}
            >
              {nome}
            </button>
          ))}
        </div>
        <div className="px-5">
          <p className="mt-2 text-[#8b97a8]">
            <span className="text-[#4ade80]">$</span> {conteudo.comando}
          </p>

          <div className="mt-4 flex flex-col gap-2">
            {conteudo.linhas.map(([chave, valor]) => (
              <p
                key={chave}
                className="flex gap-2 max-sm:flex-col max-sm:gap-0 max-sm:text-sm"
              >
                <span className="w-28 shrink-0 text-[#7dd3fc]">{chave}</span>
                <span className="text-[#d6dde8]">{valor}</span>
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
