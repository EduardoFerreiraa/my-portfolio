function Header() {
  const nav =
    "text-[#8b97a8] transition-all duration-150 hover:text-white max-sm:text-sm";
  const contato =
    "text-[#4ade80] transition-all duration-150 hover:text-[#00ff5e] max-sm:text-sm";

  return (
    <header className="sticky top-0 right-0 left-0 z-10 border-b border-[#191e26] bg-[#06090B]/80 p-6 backdrop-blur-md">
      <div className="flex justify-between items-center max-w-360 mx-auto font-mono max-sm:flex-col max-sm:gap-6 sm:px-10">
        <a
          href="#topo"
          className="text-white text-[18px] font-bold lowercase max-sm:text-[16px]"
        >
          <span className="text-[#4ade80]">&gt;_ </span>Eduardo.dev
        </a>
        <nav>
          <ul className="flex flex-wrap items-center gap-10 max-sm:gap-3.5">
            <a href="#sobre" className={nav}>
              sobre
            </a>
            <a href="#skills" className={nav}>
              skills
            </a>
            <a href="#projetos" className={nav}>
              projetos
            </a>
            <a href="#formacao" className={nav}>
              formação
            </a>
            <a href="#contato" className={contato}>
              contato
            </a>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
