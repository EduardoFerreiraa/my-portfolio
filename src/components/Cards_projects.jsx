import Tools from "./Tools";

function Cards_projects({
  system,
  category,
  title,
  description,
  detail1,
  detail2,
  techs = [],
  link,
  nameLink,
  dashed = false,
}) {
  return (
    <div
      className={`w-full border p-6 rounded-2xl transition-all duration-300 shadow-md shadow-black/50 hover:-translate-y-2 ${
        dashed
          ? "border-2 border-dotted border-[#1f2630] bg-[#0d1117]/0"
          : "border-[#1f2630] bg-[#0d1117]"
      }`}
    >
      <div className="flex items-center justify-between font-mono text-sm mb-5">
        <p className="text-[#aab5c5]">{system}</p>
        <p className="text-[#aab5c5]">{category}</p>
      </div>
      <div className="flex flex-col font-mono">
        <h3 className="text-2xl font-bold">{title}</h3>
        <p className="mt-4 mb-8 text-[18px] font-sans text-[#aab5c5] max-sm:text-[15px]">
          {description}
        </p>

        {detail1 && (
          <p>
            <span className="text-[#4ade80] text-sm max-sm:text-[12px]">
              +{" "}
            </span>
            {detail1}
          </p>
        )}

        {detail2 && (
          <p>
            <span className="text-[#4ade80] text-sm max-sm:text-[12px]">
              +{" "}
            </span>
            {detail2}
          </p>
        )}

        <Tools linguagens={techs} />

        {link && (
          <a
            className="mt-4 w-30 cursor-pointer font-mono text-[#4ade80] hover:underline"
            href={link}
            target="_blank"
            rel="noreferrer"
          ></a>
        )}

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
