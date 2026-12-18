import { useState, useEffect } from "react";

function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 15);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const sublinhado =
    "relative after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[#4ade80] after:transition-transform after:duration-300 hover:after:scale-x-100";

  const nav = `${sublinhado} text-[#8b97a8] transition-colors duration-150 hover:text-white max-sm:text-xs`;
  const contato = `${sublinhado} text-[#4ade80] transition-colors duration-150 hover:text-[#00ff5e] max-sm:text-xs`;

  return (
    <header className="sticky top-0 z-10 overflow-hidden p-6 max-sm:px-4 max-sm:py-4">
      <div
        className={`absolute inset-0 border-b border-[#191e26] bg-[#06090B]/80 backdrop-blur-md transition-transform duration-500 ease-out ${
          scrolled ? "translate-y-0" : "-translate-y-full"
        }`}
      />
      <div className="relative flex justify-between items-center max-w-360 mx-auto font-mono max-sm:flex-col max-sm:gap-3 sm:px-10">
        <a
          href="#topo"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="text-white text-[18px] font-bold lowercase max-sm:text-[16px]"
        >
          <span className="text-[#4ade80]">&gt;_ </span>Eduardo.dev
        </a>
        <nav>
          <ul className="flex flex-wrap items-center gap-10 max-sm:justify-center max-sm:gap-x-3 max-sm:gap-y-1">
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
