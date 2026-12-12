function Footer() {
  return (
    <footer className="w-full border-t border-[#1f2630] font-mono">
      <div className="mt-8 mb-8 flex items-center justify-between max-w-340 mx-auto max-sm:flex-col max-sm:gap-1 max-sm:text-center max-sm:px-6 sm:px-10">
        <p className="text-[#8b97a8] text-sm max-sm:text-[12px] sm:text-[15px]">
          &copy; 2026 Eduardo Ferreira • Uberlândia, MG
        </p>
        <div className="flex items-center gap-1">
          <p className="text-[#8b97a8] text-sm max-sm:text-[12px] sm:text-[15px]">exit 0</p>
          <div className="w-2 h-4 animate-blink bg-[#4ade80] max-sm:w-2 max-sm:h-3"></div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
