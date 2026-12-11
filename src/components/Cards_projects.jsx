function Cards_projects({
  id,
  system,
  category,
  title,
  description,
  detail1,
  detail2,
  link,
  nameLink,
}) {
  const isPortfolio = id === 6;

  return (
    <div
      className={`w-full border p-6 rounded-2xl transition-all duration-300 shadow-md shadow-black/50 hover:-translate-y-2 ${
        isPortfolio
          ? "border-3 border-dotted border-[#1f2630] bg-[#0d1117]/0"
          : "border-[#1f2630] bg-[#0d1117]"
      }`}
    >
      <div className="flex items-center justify-between font-mono text-sm mb-5">
        <p className="text-[#aab5c5]">{system}</p>
        <p className="text-[#aab5c5]">{category}</p>
      </div>
      <div className="flex flex-col font-mono">
        <h3 className="text-2xl font-bold">{title}</h3>
        <p className="mt-4 mb-8 text-[18px] font-sans text-[#aab5c5]">
          {description}
        </p>
        <p>
          <span className="text-[#4ade80] text-sm">+ </span>
          {detail1}
        </p>
        <p>
          <span className="text-[#4ade80] text-sm">+ </span>
          {detail2}
        </p>
        <div className="text-sm mt-4 flex items-center justify-start gap-3">
          <p className="text-sm uppercase border border-[#1f2630] text-blue-300 p-2 rounded-xl">
            Html5
          </p>
          <p className="text-sm uppercase border border-[#1f2630] text-blue-300 p-2 rounded-xl">
            Css3
          </p>
          <p className="text-sm border border-[#1f2630] text-blue-300 p-2 rounded-xl">
            JavaScript
          </p>
          <p className="text-sm border border-[#1f2630] text-blue-300 p-2 rounded-xl">
            PostgreSQL
          </p>
        </div>
        <a
          className="cursor-pointer w-30 mt-4 font-mono text-[#4ade80] hover:underline"
          href={link}
          target="_blank"
        >
          {nameLink}
        </a>
      </div>
    </div>
  );
}

export default Cards_projects;
