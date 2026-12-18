function Skills() {
  const styleSkills =
    "text-sm border border-[#1f2630] bg-[#0a0d12] text-center font-mono rounded-xl px-2.5 py-2";

  return (
    <section id="skills" className="w-full border-b border-[#222b38]">
      <div className="mt-30 mb-30 max-w-360 mx-auto max-sm:px-6 sm:px-10">
        <p className="text-[#4ade80] font-mono max-sm:text-sm">// 02 skills</p>
        <p className="mt-2 text-[#aab5c5] font-mono max-sm:text-sm">
          <span className="text-[#4ade80]">$</span> cat skills.json
        </p>
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mt-15 gap-4">
          <div className="border border-[#1f2630] bg-[#0d1117] p-6 rounded-2xl">
            <p className="text-sm font-mono text-[#aab5c5]">web.frontend</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <div className={styleSkills}>HTML5</div>
              <div className={styleSkills}>CSS3</div>
              <div className={styleSkills}>JavaScript</div>
              <div className={styleSkills}>React</div>
              <div className={styleSkills}>Tailwind CSS</div>
            </div>
          </div>
          <div className="border border-[#1f2630] bg-[#0d1117] p-6 rounded-2xl">
            <p className="text-sm font-mono text-[#aab5c5]">web.backend</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <div className={styleSkills}>Node.js</div>
              <div className={styleSkills}>Express</div>
              <div className={styleSkills}>REST APIs</div>
            </div>
          </div>
          <div className="border border-[#1f2630] bg-[#0d1117] p-6 rounded-2xl">
            <p className="text-sm font-mono text-[#aab5c5]">database</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <div className={styleSkills}>MySQL</div>
              <div className={styleSkills}>PostgreSQL</div>
              <div className={styleSkills}>SQL</div>
            </div>
          </div>
          <div className="border border-[#1f2630] bg-[#0d1117] p-6 rounded-2xl">
            <p className="text-sm font-mono text-[#aab5c5]">tools</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <div className={styleSkills}>Git</div>
              <div className={styleSkills}>GitHub</div>
              <div className={styleSkills}>VS CODE</div>
              <div className={styleSkills}>Linux</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
