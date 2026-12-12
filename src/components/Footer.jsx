function Footer() {
  return (
    <footer className="w-full border-t border-[#1f2630] font-mono">
      <div className="mt-8 mb-8 flex items-center justify-between max-w-340 mx-auto">
        <p className="text-[#8b97a8] text-sm">
          &copy; 2026 Eduardo Ferreira • Uberlândia, MG
        </p>
        <div className="flex items-center gap-1">
          <p className="text-[#8b97a8] text-sm">exit 0</p>
          <div className="w-2 h-4 animate-blink bg-[#4ade80]"></div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
