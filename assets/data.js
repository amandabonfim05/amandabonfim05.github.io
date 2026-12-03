// Conteúdo do portfólio. Para atualizar o site, edite só este arquivo.
const GH = "https://github.com/amandabonfim05";
const CERT = "assets/certificados/";

window.PORTFOLIO = {
  contact: {
    email: "amandabonfim05@gmail.com",
    linkedin: "https://www.linkedin.com/in/amanda-bonfim-9080b225b",
    github: GH,
  },

  // Ficha da jogadora: competências comportamentais do currículo
  traits: [
    { key: "LOG", pt: "Raciocínio lógico", en: "Logical thinking", icon: "🧠" },
    { key: "PRB", pt: "Resolução de problemas", en: "Problem solving", icon: "🛠️" },
    { key: "ORG", pt: "Organização", en: "Organization", icon: "🗂️" },
    { key: "EQP", pt: "Trabalho em equipe", en: "Teamwork", icon: "🤝" },
    { key: "APR", pt: "Aprendizado contínuo", en: "Continuous learning", icon: "📈" },
    { key: "REQ", pt: "Análise de requisitos", en: "Requirements analysis", icon: "📋" },
    { key: "DET", pt: "Atenção a detalhes", en: "Attention to detail", icon: "🔍" },
  ],

  languages: [
    { flag: "🇧🇷", pt: "Português", en: "Portuguese", lvl: 4, lvlPt: "Nativo", lvlEn: "Native" },
    { flag: "🇺🇸", pt: "Inglês", en: "English", lvl: 3, lvlPt: "Intermediário", lvlEn: "Intermediate" },
    { flag: "🇪🇸", pt: "Espanhol", en: "Spanish", lvl: 1, lvlPt: "Básico", lvlEn: "Basic" },
    { flag: "🇮🇹", pt: "Italiano", en: "Italian", lvl: 1, lvlPt: "Básico", lvlEn: "Basic" },
  ],

  // Carreira, da mais recente para a mais antiga
  career: [
    {
      club: "Grupo Vitalmed", crest: "VM", color: "#e11d48",
      rolePt: "Assistente de Suporte ao Sistema", roleEn: "System Support Assistant",
      period: "10/2026 — " , periodEndPt: "atual", periodEndEn: "present",
      tagPt: "Promoção", tagEn: "Promoted",
      pt: [
        "Desenvolvimento e manutenção de rotinas e relatórios no ERP Protheus/TOTVS (AdvPL)",
        "Suporte a clientes e usuários em sistemas corporativos",
        "Análise de problemas, testes e implementação de melhorias",
      ],
      en: [
        "Building and maintaining routines and reports in the TOTVS Protheus ERP (AdvPL)",
        "Supporting clients and users of corporate systems",
        "Troubleshooting, testing and rolling out improvements",
      ],
    },
    {
      club: "Grupo Vitalmed", crest: "VM", color: "#e11d48",
      rolePt: "Estágio em Tecnologia da Informação", roleEn: "IT Intern",
      period: "01/2026 — 09/2026",
      pt: [
        "Desenvolvimento e manutenção de soluções de TI",
        "Suporte a usuários no ambiente Protheus/TOTVS",
        "Testes e apoio na implementação de melhorias",
      ],
      en: [
        "Developed and maintained IT solutions",
        "Supported users of the TOTVS Protheus environment",
        "Tested and helped deliver improvements",
      ],
    },
    {
      club: "Procont Assessoria Contábil", crest: "PC", color: "#2563eb",
      rolePt: "Estágio em TI", roleEn: "IT Intern",
      period: "2023 — 2025",
      pt: [
        "Desenvolvi e implantei um chatbot de atendimento via WhatsApp",
        "Automação de processos fiscais (RPA) e integração de ferramentas",
        "Suporte ao sistema interno e às demandas de tecnologia",
      ],
      en: [
        "Built and deployed a WhatsApp customer-service chatbot",
        "Automated tax processes (RPA) and integrated internal tools",
        "Supported the internal system and day-to-day IT requests",
      ],
    },
    {
      club: "Freelancer", crest: "FL", color: "#f97316",
      rolePt: "Desenvolvimento Web e RPA", roleEn: "Web Development & RPA",
      period: "Projetos independentes", periodEn: "Independent projects",
      pt: [
        "Sites e aplicações web sob medida, do Figma ao deploy",
        "Automações e RPA em Python para tarefas repetitivas",
        "Levantamento de necessidades, implementação, testes e ajustes",
      ],
      en: [
        "Custom websites and web apps, from Figma to deployment",
        "Python automation and RPA for repetitive tasks",
        "Requirements gathering, implementation, testing and fine-tuning",
      ],
    },
  ],

  // Projetos = planetas da galáxia
  projects: [
    {
      id: "tvb", emoji: "⚖️", cat: "web", color: "#f59e0b", featured: true,
      name: "Torres & Vilas Boas Advocacia",
      pt: "Landing page em produção para um escritório de advocacia. Rastreia conversões do Google Ads via GTM, não usa nenhuma dependência e tem cerca de 300 KB.",
      en: "Live landing page for a law firm. It tracks Google Ads conversions through GTM, uses zero dependencies and weighs about 300 KB.",
      stack: ["HTML", "CSS", "JavaScript", "Cloudflare", "GTM"],
      repo: GH + "/lading-page_tvb", live: "https://torresvilasboas.adv.br",
    },
    {
      id: "procont-site", emoji: "🧮", cat: "web", color: "#38bdf8", featured: true,
      name: "Site Procont",
      pt: "Site em produção para um escritório de contabilidade. Tem área de admin para publicações e um calendário de obrigações fiscais gerado a partir de planilha.",
      en: "Live website for an accounting firm, with an admin area for posts and a tax-deadline calendar generated from a spreadsheet.",
      stack: ["Next.js", "PostgreSQL", "AWS Lightsail", "Neon"],
      live: "https://procontassessoriacontabil.com.br",
    },
    {
      id: "consultoria", emoji: "📊", cat: "web", color: "#a78bfa", featured: true,
      name: "Site Consultoria",
      pt: "Plataforma de consultoria financeira com clientes, contratos, análise em etapas, dashboard de metas e relatórios em PDF. Roda serverless na AWS, com infraestrutura em Terraform.",
      en: "Financial consulting platform with clients, contracts, a multi-step analysis, a goals dashboard and PDF reports. It runs serverless on AWS, with infrastructure in Terraform.",
      stack: ["React", "Node.js", "Prisma", "PostgreSQL", "AWS Lambda", "Terraform"],
      repo: GH + "/site_consultoria",
    },
    {
      id: "rpa", emoji: "🤖", cat: "auto", color: "#22c55e", featured: true,
      name: "RPA Procont (e-CAC / PGFN)",
      pt: "Robôs que consultam o e-CAC e a PGFN, resolvem CAPTCHAs com OCR, baixam documentos e enviam relatórios por e-mail. Os executáveis são gerados pelo GitHub Actions.",
      en: "Bots that check Brazil's federal tax portals (e-CAC, PGFN), solve CAPTCHAs with OCR, download documents and email reports. GitHub Actions builds the executables.",
      stack: ["Python", "Playwright", "OpenCV", "Pandas", "GitHub Actions"],
      repo: GH + "/rpa_procont",
    },
    {
      id: "bot", emoji: "💬", cat: "auto", color: "#10b981", featured: true,
      name: "Procont Bot (WhatsApp)",
      pt: "Chatbot de autoatendimento para rescisões, férias, impostos e boletos. Guarda o estado de cada conversa no MongoDB e valida datas de férias pelas regras da CLT.",
      en: "Self-service chatbot for terminations, vacations, taxes and payment slips. It keeps each conversation's state in MongoDB and checks vacation dates against labor-law rules.",
      stack: ["Node.js", "Express", "MongoDB", "Render"],
      repo: GH + "/ChatoBot",
    },
    {
      id: "knoot", emoji: "🕸️", cat: "data", color: "#ec4899", featured: true,
      name: "Knoot — Grafo de Conhecimento",
      pt: "Conecta ideias em um grafo interativo. No banco: 11 procedures, triggers de auditoria e de estatísticas, e busca com índices pg_trgm.",
      en: "Connects ideas in an interactive graph. The database has 11 stored procedures, audit and statistics triggers, and pg_trgm search indexes.",
      stack: ["Spring Boot", "Java 21", "PostgreSQL", "React", "React Flow"],
      repo: GH + "/Projeto-Banco-de-dados",
    },
    {
      id: "learnhub", emoji: "📚", cat: "web", color: "#60a5fa",
      name: "LearnHub",
      pt: "Plataforma de resumos acadêmicos em PDF que recomenda conteúdos pelas áreas em que cada usuário mais publica.",
      en: "Platform for academic study notes in PDF that recommends content based on the subjects each user publishes in most.",
      stack: ["Python", "Flask", "SQLAlchemy", "SQLite"],
      repo: GH + "/LearnHub",
    },
    {
      id: "gnss", emoji: "🛰️", cat: "mobile", color: "#22d3ee",
      name: "Visualizador GNSS",
      pt: "App Android que desenha em tempo real a esfera celeste com os satélites GPS, Galileo e GLONASS, usando views customizadas em Canvas.",
      en: "Android app that draws a live sky plot of GPS, Galileo and GLONASS satellites with custom Canvas views.",
      stack: ["Android", "Java", "GnssStatus API"],
      repo: GH + "/Prova-Programa-o-de-dispositivos-moveis",
    },
    {
      id: "trilhas", emoji: "🗺️", cat: "mobile", color: "#84cc16",
      name: "Registro de Trilhas",
      pt: "App Android que acompanha caminhadas pelo GPS no Google Maps e salva o histórico em SQLite.",
      en: "Android app that follows walks via GPS on Google Maps and saves the history in SQLite.",
      stack: ["Android", "Java", "Google Maps", "SQLite"],
      repo: GH + "/prova-dispositivos-moveis",
    },
    {
      id: "market", emoji: "🛒", cat: "mobile", color: "#0ea5e9",
      name: "App Mercado",
      pt: "Lista de compras em Flutter com gerenciamento de estado via Provider e dados em SQLite.",
      en: "Flutter shopping list with Provider state management and SQLite storage.",
      stack: ["Flutter", "Dart", "Provider", "SQLite"],
      repo: GH + "/App-market",
    },
    {
      id: "pooa", emoji: "🔐", cat: "acad", color: "#c084fc",
      name: "POOA — Design Patterns",
      pt: "Serviço de criptografia de senhas que aplica os padrões Strategy e Factory.",
      en: "Password-encoding service built with the Strategy and Factory design patterns.",
      stack: ["Java", "Maven", "JUnit"],
      repo: GH + "/POOA",
    },
  ],

  // Raias de natação = competências técnicas do currículo
  lanes: [
    { pt: "Linguagens", en: "Languages", items: ["Java", "Python", "JavaScript", "TypeScript", "HTML", "CSS", "Dart", "AdvPL"] },
    { pt: "Desenvolvimento", en: "Development", items: ["Node.js", "React", "Next.js", "NestJS", "APIs REST", "Spring Boot", "Flutter"] },
    { pt: "Dados", en: "Data", items: ["SQL", "PostgreSQL", "MySQL", "MongoDB", "DynamoDB (noções)"] },
    { pt: "Automação", en: "Automation", items: ["RPA", "Python", "Playwright", "n8n", "UiPath"] },
    { pt: "Cloud / DevOps", en: "Cloud / DevOps", items: ["AWS", "Terraform", "Git", "GitHub Actions", "Cloudflare"] },
    { pt: "Ferramentas", en: "Tools", items: ["Protheus/TOTVS", "Domínio Sistemas", "Figma", "Linux"] },
  ],

  // Troféus = cursos e certificações
  trophies: [
    { medal: "gold", name: "AWS Cloud Practitioner", org: "AWS Treina Brasil", meta: "12h17 · 2026", url: CERT + "aws-cloud-practitioner.pdf" },
    { medal: "gold", name: "Fundamentos de Nuvem", nameEn: "Cloud Fundamentals", org: "AWS Treina Brasil", meta: "3h11 · 2026", url: CERT + "aws-fundamentos-nuvem.pdf" },
    { medal: "silver", name: "Fundamentos da IA", nameEn: "AI Fundamentals", org: "AWS Treina Brasil", meta: "2h37 · 2026", url: CERT + "aws-fundamentos-ia.pdf" },
    { medal: "silver", name: "Nuvem e IA para Empresas", nameEn: "Cloud & AI for Business", org: "AWS Treina Brasil", meta: "1h35 · 2026" },
    { medal: "bronze", name: "Apps Móveis com Flutter", nameEn: "Mobile Apps with Flutter", org: "Instituto de Computação — UFBA", meta: "30h · 2024", url: CERT + "flutter-ufba.pdf" },
    { medal: "bronze", name: "& CAMP", nameEn: "& CAMP", org: "iFood", meta: "2026", url: CERT + "ifood-and-camp.pdf" },
  ],

  courses: {
    pt: ["Programação Orientada a Objetos", "Front-End", "Bancos de Dados", "Programação Web", "Redes", "Segurança e Auditoria de Sistemas", "Testes e Qualidade de Software", "Arquitetura de Software", "Sistemas Distribuídos", "Governança de TI", "Inteligência Artificial"],
    en: ["Object-Oriented Programming", "Front-End", "Databases", "Web Programming", "Networks", "Systems Security & Auditing", "Software Testing & Quality", "Software Architecture", "Distributed Systems", "IT Governance", "Artificial Intelligence"],
  },
};
