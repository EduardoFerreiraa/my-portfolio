function Contact() {
  return (
    <section id="contato" className="w-full">
      <div className="mt-30 mb-25 max-w-340 mx-auto">
        <div className="font-mono">
          <p className="text-[#4ade80]">// 06 contato</p>
          <p className="mt-2 text-[#8b97a8]">
            <span className="text-[#4ade80]">$</span> ./contato --abrir
          </p>
        </div>
        <div className="mt-12 font-mono">
          <h3 className="w-180 text-6xl font-black">
            Vamos construir algo juntos?
          </h3>
          <p className="w-150 text-xl mt-8 text-[#a3afc1] font-sans">
            Estou em busca da minha primeira oportunidade como desenvolvedor. Me
            chame por qualquer canal abaixo.
          </p>
          <div className="mt-8 flex items-center justify-start gap-4">
            <a
              href="#"
              className="text-black border bg-[#4ade80] p-4 rounded-xl"
              target="_blank"
            >
              linkedin ↗
            </a>
            <a
              href="https://github.com/EduardoFerreiraa"
              target="_blank"
              className="border border-[#2a3442] p-4 rounded-xl transform-all duration-150 hover:bg-[#4ade80] hover:text-black hover:border-transparent"
            >
              github ↗
            </a>
            <p className="border border-[#2a3442] p-4 rounded-xl transform-all duration-150 hover:bg-[#4ade80] hover:text-black hover:border-transparent">
              eduardoferreiraalmeida20@gmail.com
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
