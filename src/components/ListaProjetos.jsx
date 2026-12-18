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
    techs: ["HTML5", "CSS3", "JavaScript", "PostgreSQL", "Express"],
    link: "https://github.com/EduardoFerreiraa/sistema-gestao-clientes",
    nameLink: "ver código ↗",
  },
  {
    id: 2,
    system: "Full Stack",
    category: "em breve...",
    title: "Agendamento de horários",
    description:
      "Sistema de agendamento online com login, escolha de horários livres e cancelamento.",
    detail1: "login e cadastro de usuários",
    detail2: "horários sem conflito",
    techs: ["React", "Tailwind", "JavaScript", "Express", "Node.js"],
    nameLink: "ver código ↗",
  },
  {
    id: 3,
    system: "mais",
    title: "Portfólio anterior",
    description: "Confira também a versão anterior do meu portfólio.",
    link: "https://eduardoferreiraa.github.io/eduardo-portfolio/src/pages/index.html",
    nameLink: "Abrir ↗",
    techs: ["HTML5", "CSS3"],
    dashed: true,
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
          techs={projeto.techs}
          link={projeto.link}
          nameLink={projeto.nameLink}
          dashed={projeto.dashed}
        />
      ))}
    </div>
  );
}

export default ListaProjetos;
