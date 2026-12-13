function Sobre() {
  return (
    <section
      id="sobre"
      className="w-full border-t border-b border-[#222b38]/40 bg-[#0a0d12]/40"
    >
      <div className="mt-30 mb-25 max-w-360 mx-auto max-sm:px-6 sm:px-10">
        <div className="flex items-start justify-around gap-10 max-sm:flex-col">
          <div className="flex flex-col items-start gap-5">
            <p className="mt-6 text-[#4ade80] font-mono max-sm:text-sm">
              // 01 sobre
            </p>
            <h1 className="text-5xl leading-14 font-mono font-black max-sm:text-[1.7rem] max-sm:leading-8">
              Aprendo construindo coisas que as pessoas realmente usam.
            </h1>
          </div>
          <div className="flex flex-col items-start gap-8 w-450 leading-9 max-sm:leading-8 max-sm:w-full">
            <p className="text-[#aab5c5] text-[20px] max-sm:text-[18px]">
              Sou de Uberlândia (MG), curso Análise e Desenvolvimento de Sistema
              na UNICESUMAR e complemento os estudos com o curso de Full Stack
              Web.
            </p>
            <p className="text-[#aab5c5] text-[20px] max-sm:text-[18px]">
              Cada projeto meu nasce de um problema real. Meu foco é entender a
              dor do usuário antes de escrever a primeira linha de código,
              transformando rotinas complexas em interfaces simples, intuitivas
              e que realmente fazem sentido no dia a dia.
            </p>
            <p className="text-[#aab5c5] text-[20px] max-sm:text-[18px]">
              Estou em busca da minha primeira oportunidade como desenvolvedor,
              para aplicar o que aprendo em projetos reais e evoluir junto com
              um time.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Sobre;
