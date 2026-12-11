function Projects() {
  return (
    <section
      id="projetos"
      className="w-full border-t border-b border-[#222b38]/40 bg-[#0a0d12]/40"
    >
      <div className="mt-30 mb-25 max-w-340 mx-auto">
        <div>
          <p className="text-[#4ade80] font-mono">// 03 projetos</p>
          <p className="mt-2 font-mono">
            <span className="text-[#4ade80]">$</span> ls -la ./projetos
          </p>
        </div>
        <div className="mt-10 w-full border border-[#1f2630] bg-[#0d1117] rounded-2xl py-6 px-10 transition-all duration-300 shadow-md shadow-black/50 hover:-translate-y-2">
          <div className="flex items-center gap-2">
            <svg
              className="h-3.5 w-3.5 fill-[#fbbf24]"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            <p>
              <span className="text-yellow-300">destaque</span> web app
            </p>
          </div>
          <div className="flex items-center justify-between">
            <div className="mt-4">
              <h2 className="text-4xl font-mono font-black">StockFlow</h2>
              <p className="mt-4 text-[18px] text-[#aab5c5] w-130">
                Sistema de controle de estoque pensado para o dia a dia: você vê
                tudo em uma tabela, cadastra produtos rápido e é avisado antes
                de o estoque acabar.
              </p>

              <ul className="flex flex-col gap-1 items-start mt-10 font-mono ">
                <li>
                  <span className="text-[#4ade80]">[x] </span>tabela de produtos
                </li>
                <li>
                  <span className="text-[#4ade80]">[x] </span>cadastro de itens
                </li>
                <li>
                  <span className="text-[#4ade80]">[x] </span>alertas de estoque
                  baixo
                </li>
                <li>
                  <span className="text-[#4ade80]">[x] </span>editar e excluir
                </li>
              </ul>

              <div className="text-sm mt-8 mb-6 flex items-center justify-start gap-3">
                <p className="text-sm uppercase border border-[#1f2630] text-blue-300 p-2 rounded-xl">
                  Html5
                </p>
                <p className="text-sm uppercase border border-[#1f2630] text-blue-300 p-2 rounded-xl">
                  Css3
                </p>
                <p className="text-sm border border-[#1f2630] text-blue-300 p-2 rounded-xl">
                  React
                </p>
                <p className="text-sm border border-[#1f2630] text-blue-300 p-2 rounded-xl">
                  Tailwind CSS
                </p>
                <p className="text-sm border border-[#1f2630] text-blue-300 p-2 rounded-xl">
                  Express
                </p>
                <p className="text-sm border border-[#1f2630] text-blue-300 p-2 rounded-xl">
                  Postgre SQL
                </p>
              </div>

              <a
                className="font-mono text-[#4ade80] hover:underline"
                href="https://github.com/EduardoFerreiraa/stockflow"
                target="_blank"
              >
                ver código ↗
              </a>
            </div>

            <div className="w-170 mr-4 mb-10 border border-[#1f2630] bg-[#07090c] rounded-xl p-2">
              <table className="w-full font-mono">
                <thead className="w-full border-b border-[#1f2630]">
                  <tr>
                    <th
                      scope="col"
                      className="uppercase text-[#8b97a8] text-sm text-left"
                    >
                      Produto
                    </th>
                    <th
                      scope="col"
                      className="uppercase text-[#8b97a8] text-sm"
                    >
                      Qtd
                    </th>
                    <th
                      scope="col"
                      className="uppercase text-[#8b97a8] text-sm text-right"
                    >
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="w-full text-center text-sm">
                  <tr className="border-b border-[#1f2630]">
                    <td className="text-left">Produto A</td>
                    <td>48</td>
                    <td className="text-[#4ade80]">
                      <div className="flex items-center justify-end gap-2">
                        <div className="w-2 h-2 bg-[#4ade80] rounded-4xl"></div>
                        <span>ok</span>
                      </div>
                    </td>
                  </tr>

                  <tr className="border-b border-[#1f2630]">
                    <td className="text-left">Produto B</td>
                    <td>12</td>
                    <td className="text-yellow-300">
                      <div className="flex items-center justify-end gap-2">
                        <div className="w-2 h-2 bg-yellow-300 rounded-4xl"></div>
                        <span>baixo</span>
                      </div>
                    </td>
                  </tr>

                  <tr className="border-b border-[#1f2630]">
                    <td className="text-left">Produto C</td>
                    <td>168</td>
                    <td className="text-[#4ade80]">
                      <div className="flex items-center justify-end gap-2">
                        <div className="w-2 h-2 bg-[#4ade80] rounded-4xl"></div>
                        <span>ok</span>
                      </div>
                    </td>
                  </tr>

                  <tr className="border-b border-[#1f2630]">
                    <td className="text-left">Produto D</td>
                    <td>7</td>
                    <td className="text-yellow-300">
                      <div className="flex items-center justify-end gap-2">
                        <div className="w-2 h-2 bg-yellow-300 rounded-4xl"></div>
                        <span>baixo</span>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
              <figcaption className="pt-2.5 px-2 text-[#8b97a8] font-mono text-sm">
                prévia ilustrativa da interface
              </figcaption>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-4 mt-8">
          <div className="w-100 border border-[#1f2630] bg-[#0d1117] p-6 rounded-2xl transition-all duration-300 shadow-md shadow-black/50 hover:-translate-y-2">
            <div className="flex items-center justify-between font-mono text-sm mb-5">
              <p className="text-[#aab5c5]">full stack</p>
              <p className="text-[#aab5c5]">CRUD</p>
            </div>
            <div className="flex flex-col font-mono">
              <h3 className="text-2xl font-bold">Gestão de Clientes</h3>
              <p className="mt-4 mb-8 text-[18px] font-sans text-[#aab5c5]">
                Sistema profissional para cadastrar e acompanhar clientes.
              </p>
              <p>
                <span className="text-[#4ade80] text-sm">+ </span>criar e listar
              </p>
              <p>
                <span className="text-[#4ade80] text-sm">+ </span>atualizar e
                deletar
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
                className="mt-4 font-mono text-[#4ade80] hover:underline"
                href="https://github.com/EduardoFerreiraa/stockflow"
                target="_blank"
              >
                ver código ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Projects;
