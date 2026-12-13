function Tools({ linguagens }) {
  return (
    <div className="text-sm mt-4 flex flex-wrap items-center justify-start gap-3">
      {linguagens.map((linguagem) => (
        <span
          key={linguagem}
          className="rounded-xl border border-[#1f2630] p-2 text-sm text-blue-300"
        >
          {linguagem}
        </span>
      ))}
    </div>
  );
}

export default Tools;
