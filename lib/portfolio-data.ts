export const profile = {
  brand: "dnsouzadev",
  name: "Daniel de Deus Souza",
  role: "Desenvolvedor Full Stack Jr.",
  location: "Macaé, RJ, Brasil",
  availability: "Disponível para remoto",
  phone: "+55 22 99101-3760",
  email: "workdndsza@gmail.com",
  linkedin: "https://linkedin.com/in/dnsouzadev",
  github: "https://github.com/dnsouzadev",
  summary:
    "Desenvolvedor Full Stack com mais de 1 ano de experiência na construção de aplicações web e sistemas backend escaláveis. Trabalho com Java (Spring Boot, JPA/Hibernate), PHP (Laravel), Python (Django, FastAPI) e JavaScript (Node.js, Next.js, React). Foco constante em código limpo, manutenibilidade e impacto real no negócio.",
  openTo: "Aberto a novas oportunidades em backend ou full stack.",
}

export const experiences = [
  {
    title: "Desenvolvedor de Software Junior",
    company: "CriarD Technology",
    location: "Macaé, RJ",
    period: "11/2025 — Atualmente",
    description:
      "Atuação no desenvolvimento e manutenção de sistemas web e desktop, participando de todas as etapas do projeto, desde o planejamento até a entrega. Experiência com desenvolvimento backend, integrações, automação de processos e evolução de sistemas legados, sempre com foco em qualidade, desempenho e escalabilidade.",
  },
  {
    title: "Desenvolvedor de Software Trainee",
    company: "CriarD Technology",
    location: "Macaé, RJ",
    period: "06/2025 — 11/2025",
    description:
      "Atuação no desenvolvimento e manutenção de sistemas web, com foco em aplicações PHP e Laravel. Experiência na evolução de sistemas legados, implantação de novas funcionalidades, desenvolvimento de soluções personalizadas em Java e Python e otimização de bancos de dados relacionais.",
  },
]

export const projects = [
  {
    title: "Editor Zoldyck",
    description:
      "Aplicação web para edição e execução de algoritmos em Portugol, voltada ao ensino de lógica de programação. Suporta condicionais, laços, vetores e matrizes, com tema claro/escuro e exportação para PNG, PDF e DOCX. React, Vite, Tailwind CSS e Monaco Editor.",
    github: "https://github.com/dnsouzadev/editor-zoldyck",
    demo: "https://portugol.me",
    tags: ["React", "Vite", "Tailwind", "Monaco"],
  },
  {
    title: "Gestão de Inadimplência",
    description:
      "Software freelancer para gestão de inadimplência: automatização da verificação de clientes, envio de propostas de renegociação, consumo de APIs para consulta de telefones e integração com SMS e WhatsApp para otimizar o contato com clientes.",
    github: null,
    demo: null,
    tags: ["APIs", "Automação", "SMS", "WhatsApp"],
  },
]

export const education = {
  degree: "Bacharelado em Sistemas de Informação",
  school: "Faculdade Miguel Ângelo da Silva Santos (FeMASS)",
  location: "Macaé, RJ",
  period: "02/2026 — 12/2029",
  status: "Em andamento",
}

export const skillGroups = [
  {
    label: "Linguagens",
    items: ["Java", "Python", "PHP", "SQL", "JavaScript"],
  },
  {
    label: "Back-end",
    items: [
      "Spring Boot",
      "Spring Security",
      "FastAPI",
      "Django",
      "Laravel",
      "API REST",
      "JWT",
    ],
  },
  {
    label: "Bancos de dados",
    items: ["MySQL", "PostgreSQL", "SQL Server"],
  },
  {
    label: "Práticas & ferramentas",
    items: [
      "SOLID",
      "Clean Code",
      "Git",
      "Docker",
      "Swagger/OpenAPI",
      "Postman",
      "Scrum",
      "Kanban",
    ],
  },
]

export const languages = [
  { name: "Português", level: "Nativo" },
  { name: "Inglês", level: "Intermediário — leitura técnica" },
]

export const navLinks = [
  { href: "#about", label: "Sobre" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experiência" },
  { href: "#projects", label: "Projetos" },
  { href: "#contact", label: "Contato" },
]
