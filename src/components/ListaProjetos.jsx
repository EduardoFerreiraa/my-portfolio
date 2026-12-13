import Cards_projects from "./Cards_projects";

const meusProjetos = [
  {
    id: 1,
    system: "Full Stack",
    category: "CRUD",
    title: "Gestão de Clientes",
    description: "Sistema profissional para cadastrar e acompanhar clientes.",
    detail1: "criar e listar",
    detail2: "atualizar e deletar",
    nameLink: "ver código ↗",
  },
  {
    id: 2,
    system: "React",
    category: "dashboard",
    title: "Gestão Financeira",
    description:
      "Sistema de gestão financeira feito com React, começando pelo design das telas.",
    detail1: "interface em componentes",
    detail2: "telas claras e objetivas",
    nameLink: "ver código ↗",
  },
  {
    id: 3,
    system: "full stack",
    category: "CRUD",
    title: "Gestão de Clientes",
    description: "Sistema profissional para cadastrar e acompanhar clientes.",
    detail1: "criar e listar",
    detail2: "atualizar e deletar",
    nameLink: "ver código ↗",
  },
  {
    id: 4,
    system: "Full Stack",
    category: "em breve...",
    title: "Gestão Financeira",
    description: "Sistema profissional para cadastrar e acompanhar clientes.",
    detail1: "criar e listar",
    detail2: "atualizar e deletar",
    nameLink: "ver código ↗",
  },
  {
    id: 5,
    system: "Full Stack",
    category: "em breve...",
    title: "Gestão Financeira",
    description: "Sistema profissional para cadastrar e acompanhar clientes.",
    detail1: "criar e listar",
    detail2: "atualizar e deletar",
    nameLink: "ver código ↗",
  },
  {
    id: 6,
    system: "mais",
    title: "Portfólio anterior",
    description: "Confira também a versão anterior do meu portfólio.",
    detail1: "criar e listar",
    detail2: "atualizar e deletar",
    link: "https://eduardoferreiraa.github.io/eduardo-portfolio/src/pages/index.html",
    nameLink: "Abrir ↗",
  },
];

function ListaProjetos() {
  return (
    <div className="grid grid-cols-3 mt-8 gap-6 max-sm:grid-cols-1">
      {meusProjetos.map((projeto) => (
        <Cards_projects
          key={projeto.id}
          id={projeto.id}
          system={projeto.system}
          category={projeto.category}
          title={projeto.title}
          description={projeto.description}
          detail1={projeto.detail1}
          detail2={projeto.detail2}
          link={projeto.link}
          nameLink={projeto.nameLink}
        />
      ))}
    </div>
  );
}

export default ListaProjetos;
