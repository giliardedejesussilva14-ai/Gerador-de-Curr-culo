import { ResumeData } from '../types';

export const techSampleResume: ResumeData = {
  personalInfo: {
    fullName: 'Lucas Oliveira Santos',
    headline: 'Engenheiro de Software Sênior & Tech Lead',
    email: 'lucas.santos@email.com',
    phone: '+55 (11) 98765-4321',
    location: 'Sâo Paulo, SP - Brasil',
    linkedin: 'linkedin.com/in/lucas-santos-tech',
    website: 'github.com/lucassantos-dev',
    summary:
      'Engenheiro de Software Sênior com mais de 8 anos de experiência no desenvolvimento de sistemas distribuídos, microsserviços de alta disponibilidade e liderança técnica de equipes multidisciplinares. Especialista em TypeScript, Node.js, React e infraestrutura em nuvem (AWS/GCP). Apaixonado por arquitetura limpa, automação e mentoria de desenvolvedores.',
    photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
  },
  experience: [
    {
      id: 'exp-1',
      position: 'Líder Técnico de Desenvolvimento (Tech Lead)',
      company: 'Fintech Nexus Digital',
      location: 'São Paulo, SP',
      startDate: 'Jan 2022',
      endDate: 'Presente',
      isCurrent: true,
      description:
        '• Lidero equipe de 8 engenheiros no desenvolvimento da plataforma de pagamentos instantâneos com volume superior a R$ 50M/mês.\n• Reduzi a latência de resposta das APIs de 450ms para 85ms através de otimizações de banco de dados e camadas de cache Redis.\n• Implementei esteira CI/CD automatizada, reduzindo o tempo de deploy de 2 horas para apenas 12 minutos com 0 downtime.',
    },
    {
      id: 'exp-2',
      position: 'Engenheiro de Software Full Stack Sênior',
      company: 'TechCorp Inovações',
      location: 'Remoto',
      startDate: 'Mar 2019',
      endDate: 'Dez 2021',
      isCurrent: false,
      description:
        '• Arquitetei e desenvolvi novos módulos do sistema SaaS utilizando React, Node.js e PostgreSQL, impactando mais de 200.000 usuários ativos.\n• Promovi a migração do legado monolítico para arquitetura de microsserviços orientada a eventos usando Kafka.\n• Mentorei 5 desenvolvedores júniores e plenos, elevando o padrão de qualidade de código através de code reviews rigorosos.',
    },
    {
      id: 'exp-3',
      position: 'Desenvolvedor Web Pleno',
      company: 'Agência CodeLab',
      location: 'Campinas, SP',
      startDate: 'Jun 2016',
      endDate: 'Fev 2019',
      isCurrent: false,
      description:
        '• Construí aplicações web responsivas e APIs RESTful para clientes dos setores varejista e financeiro.\n• Otimizei o desempenho de SEO e acessibilidade (WCAG 2.1) atingindo nota 98+ no Google Lighthouse em múltiplos projetos.',
    },
  ],
  education: [
    {
      id: 'edu-1',
      degree: 'Pós-Graduação em Arquitetura de Software e Cloud Computing',
      institution: 'FIAP - Faculdade de Informática e Administração Paulista',
      startDate: '2020',
      endDate: '2021',
      description: 'Especialização em microsserviços, serverless e segurança da informação.',
    },
    {
      id: 'edu-2',
      degree: 'Bacharelado em Ciência da Computação',
      institution: 'Universidade de São Paulo (USP)',
      startDate: '2012',
      endDate: '2016',
      description: 'TCC focado em algoritmos distribuídos e sistemas operacionais.',
    },
  ],
  skills: [
    { id: 'sk-1', name: 'TypeScript / JavaScript', category: 'Técnica', level: 'Especialista' },
    { id: 'sk-2', name: 'Node.js / Express / NestJS', category: 'Técnica', level: 'Especialista' },
    { id: 'sk-3', name: 'React / Next.js / Vue.js', category: 'Técnica', level: 'Especialista' },
    { id: 'sk-4', name: 'Docker / Kubernetes / AWS', category: 'Ferramentas', level: 'Avançado' },
    { id: 'sk-5', name: 'PostgreSQL / Redis / MongoDB', category: 'Técnica', level: 'Avançado' },
    { id: 'sk-6', name: 'Arquitetura de Microsserviços', category: 'Técnica', level: 'Especialista' },
    { id: 'sk-7', name: 'Liderança e Gestão Ágil (Scrum/Kanban)', category: 'Interpessoal', level: 'Avançado' },
  ],
  languages: [
    { id: 'lang-1', name: 'Português', fluency: 'Nativo' },
    { id: 'lang-2', name: 'Inglês', fluency: 'Avançado / Fluente' },
    { id: 'lang-3', name: 'Espanhol', fluency: 'Intermediário' },
  ],
  certifications: [
    { id: 'cert-1', title: 'AWS Certified Solutions Architect – Associate', issuer: 'Amazon Web Services', date: '2023' },
    { id: 'cert-2', title: 'Certified ScrumMaster (CSM)', issuer: 'Scrum Alliance', date: '2022' },
  ],
  projects: [
    {
      id: 'proj-1',
      title: 'Plataforma Open Source DevMetrics',
      description: 'Ferramenta CLI e Dashboard para análise automática de métricas de produtividade e code health em repositórios Git.',
      link: 'github.com/lucassantos/devmetrics',
    },
  ],
};

export const executiveSampleResume: ResumeData = {
  personalInfo: {
    fullName: 'Mariana Castro Mendes',
    headline: 'Gerente Executiva de Projetos e Operações (PMP®)',
    email: 'mariana.mendes@executive.com.br',
    phone: '+55 (21) 99876-5432',
    location: 'Rio de Janeiro, RJ - Brasil',
    linkedin: 'linkedin.com/in/marianacastromendes',
    website: 'marianamendes.com.br',
    summary:
      'Executiva de Operações e Gestão de Projetos com mais de 10 anos de atuação em multinacionais e empresas de tecnologia em rápida expansão. Comprovada capacidade em liderar reestruturações operacionais, gerenciar orçamentos acima de R$ 30M e otimizar processos reduzindo custos em até 25%. Fortes competências em liderança humanizada, transformação digital e governança corporativa.',
    photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
  },
  experience: [
    {
      id: 'exp-1',
      position: 'Gerente Sênior de Operações & PMO',
      company: 'Grupo Empresarial Soluções Global',
      location: 'Rio de Janeiro, RJ',
      startDate: 'Mar 2021',
      endDate: 'Presente',
      isCurrent: true,
      description:
        '• Lidero a estruturação do PMO corporativo, gerenciando portfólio estratégico de 15+ projetos simultâneos com orçamento global de R$ 35M.\n• Reestruturei processos operacionais entre as filiais, gerando economia anual de R$ 4.2M através da eliminação de redundâncias.\n• Conduzi a transição para cultura ágil corporativa, treinando mais de 120 colaboradores em frameworks Scrum e OKRs.',
    },
    {
      id: 'exp-2',
      position: 'Gerente de Projetos de Transformação Digital',
      company: 'Consultoria Estratégica Vanguarda',
      location: 'São Paulo, SP',
      startDate: 'Ago 2017',
      endDate: 'Fev 2021',
      isCurrent: false,
      description:
        '• Gerenciei projetos de implantação de ERP e CRM para grandes clientes dos setores financeiro e de saúde.\n• Mantive taxa de satisfação de clientes (NPS) em 94% e índice de entrega no prazo acima de 90% ao longo de 3.5 anos.\n• Responsável por negociações com fornecedores estratégicos globais reduzindo custos em 18%.',
    },
  ],
  education: [
    {
      id: 'edu-1',
      degree: 'MBA em Gestão Estratégica de Negócios e Projetos',
      institution: 'FGV - Fundação Getulio Vargas',
      startDate: '2017',
      endDate: '2019',
      description: 'Foco em governança corporativa, finanças empresariais e inovação.',
    },
    {
      id: 'edu-2',
      degree: 'Bacharelado em Administração de Empresas',
      institution: 'UFRJ - Universidade Federal do Rio de Janeiro',
      startDate: '2012',
      endDate: '2016',
      description: 'Laures acadêmicas e intercâmbio na Universidad de Buenos Aires.',
    },
  ],
  skills: [
    { id: 'sk-1', name: 'Gestão de Portfólio (PMO & PMP®)', category: 'Técnica', level: 'Especialista' },
    { id: 'sk-2', name: 'Transformação Digital & OKRs', category: 'Técnica', level: 'Especialista' },
    { id: 'sk-3', name: 'Planejamento Financeiro & Opex/Capex', category: 'Técnica', level: 'Avançado' },
    { id: 'sk-4', name: 'Liderança e Gestão de Pessoas', category: 'Interpessoal', level: 'Especialista' },
    { id: 'sk-5', name: 'Negociação & Gestão de Stakeholders', category: 'Interpessoal', level: 'Especialista' },
  ],
  languages: [
    { id: 'lang-1', name: 'Português', fluency: 'Nativo' },
    { id: 'lang-2', name: 'Inglês', fluency: 'Fluente (C2)' },
    { id: 'lang-3', name: 'Espanhol', fluency: 'Avançado' },
  ],
  certifications: [
    { id: 'cert-1', title: 'Project Management Professional (PMP®)', issuer: 'Project Management Institute (PMI)', date: '2018' },
    { id: 'cert-2', title: 'Agile Certified Practitioner (PMI-ACP®)', issuer: 'PMI', date: '2020' },
  ],
  projects: [],
};

export const creativeSampleResume: ResumeData = {
  personalInfo: {
    fullName: 'Gabriel Barbosa',
    headline: 'Senior Product & UX/UI Designer',
    email: 'gabriel.design@portfolio.io',
    phone: '+55 (31) 99123-8765',
    location: 'Belo Horizonte, MG - Brasil',
    linkedin: 'linkedin.com/in/gabriel-ux',
    website: 'gabrieldesign.myportfolio.com',
    summary:
      'Product Designer com 7 anos de experiência focado em criar jornadas do usuário memoráveis, sistemas de design escaláveis (Design Systems) e interfaces acessíveis para produtos digitais de alto crescimento. Combino pesquisa qualitativa com prototipagem rápida e testes de usabilidade para impulsionar métricas de conversão e retenção.',
    photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
  },
  experience: [
    {
      id: 'exp-1',
      position: 'Senior UX/UI Designer',
      company: 'Studio Criativo & E-commerce Hub',
      location: 'Belo Horizonte, MG',
      startDate: 'Fev 2021',
      endDate: 'Presente',
      isCurrent: true,
      description:
        '• Redesenhei o fluxo de checkout mobile da plataforma de e-commerce, aumentando a taxa de conversão final em 22%.\n• Criei e mantive o Design System utilizado por 4 squads de produtos digitais, padronizando componentes no Figma.\n• Realizei mais de 40 sessões de testes de usabilidade e entrevistas com usuários, refinando a arquitetura de informação.',
    },
    {
      id: 'exp-2',
      position: 'Product Designer Pleno',
      company: 'Aplicativo de Mobilidade Urbana',
      location: 'Remoto',
      startDate: 'Jan 2018',
      endDate: 'Jan 2021',
      isCurrent: false,
      description:
        '• Liderei o design de interface do aplicativo para motoristas e passageiros, reduzindo a taxa de cancelamento de corridas em 14%.\n• Trabalhei em estreita colaboração com desenvolvedores iOS/Android e gerentes de produto (PMs) garantindo fidelidade de implementação.',
    },
  ],
  education: [
    {
      id: 'edu-1',
      degree: 'Bacharelado em Design Gráfico e Digital',
      institution: 'UFMG - Universidade Federal de Minas Gerais',
      startDate: '2013',
      endDate: '2017',
      description: 'Foco em Ergonomia das Interfaces, Tipografia e Arquitetura da Informação.',
    },
  ],
  skills: [
    { id: 'sk-1', name: 'UX Design & Arquitetura de Informação', category: 'Técnica', level: 'Especialista' },
    { id: 'sk-2', name: 'UI Design & Figma / Design Systems', category: 'Técnica', level: 'Especialista' },
    { id: 'sk-3', name: 'Prototipagem Interativa & HTML/CSS', category: 'Técnica', level: 'Avançado' },
    { id: 'sk-4', name: 'Pesquisa com Usuários & Usabilidade', category: 'Técnica', level: 'Avançado' },
  ],
  languages: [
    { id: 'lang-1', name: 'Português', fluency: 'Nativo' },
    { id: 'lang-2', name: 'Inglês', fluency: 'Avançado' },
  ],
  certifications: [
    { id: 'cert-1', title: 'UX Master Certified (UXMC)', issuer: 'Nielsen Norman Group (NN/g)', date: '2021' },
  ],
  projects: [
    {
      id: 'proj-1',
      title: 'Redesign do App de Saúde Mental MindCalm',
      description: 'Estudo de caso completo de produto digital com mais de 50.000 downloads e destaque na App Store.',
      link: 'behance.net/gabriel-mindcalm',
    },
  ],
};
