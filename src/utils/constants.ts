import type { PersonalInfo, Project, Technology, NavigationItem, AppItem } from '@/types';

/** Usuário do GitHub usado na seção de repositórios. */
export const GITHUB_USERNAME = 'santosdlaysa';

export const PERSONAL_INFO: PersonalInfo = {
  name: 'Laysa Diniz',
  role: 'Desenvolvedora Fullstack',
  bio: 'Desenvolvedora apaixonada por criar experiências digitais incríveis. Fiz a transição do Direito para a tecnologia e hoje me dedico ao desenvolvimento de interfaces modernas e intuitivas. Sempre em busca de novos desafios e oportunidades para crescer na área tech! 👩‍💻',
  profileImage: '/profile.jpeg',
  resumeUrl: '/Laysa_Diniz_Curriculo.pdf',
  socialLinks: [
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/laysadiniz',
      icon: '/linkedin (1).png'
    },
    {
      name: 'GitHub',
      url: 'https://github.com/santosdlaysa',
      icon: '/github.png'
    },
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/santosdlaysa',
      icon: '/instagram.png'
    }
  ]
};

export const NAVIGATION: NavigationItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'Contatos', href: '#contatos' },
  { label: 'Tecnologias', href: '#tecnologias' },
  { label: 'Projetos', href: '#projetos' },
  { label: 'Aplicativos', href: '#aplicativos' },
  { label: 'GitHub', href: '#github' }
];

export const TECHNOLOGIES: Technology[] = [
  {
    name: 'HTML',
    icon: '/imght.svg',
    category: 'frontend'
  },
  {
    name: 'CSS',
    icon: '/vscode-icons_file-type-css.svg',
    category: 'frontend'
  },
  {
    name: 'JavaScript',
    icon: '/vscode-icons_file-type-js-official.svg',
    category: 'frontend'
  },
  {
    name: 'TypeScript',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',
    category: 'frontend'
  },
  {
    name: 'React',
    icon: '/logos_react.svg',
    category: 'frontend'
  },
  {
    name: 'React Native',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
    category: 'frontend'
  },
  {
    name: 'Next.js',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg',
    category: 'frontend'
  },
  {
    name: 'Tailwind CSS',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg',
    category: 'frontend'
  },
  {
    name: 'Vite',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitejs/vitejs-original.svg',
    category: 'frontend'
  },
  {
    name: 'Node.js',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
    category: 'backend'
  },
  {
    name: 'NestJS',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nestjs/nestjs-original.svg',
    category: 'backend'
  },
  {
    name: 'Python',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
    category: 'backend'
  },
  {
    name: 'C# / .NET',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg',
    category: 'backend'
  },
  {
    name: 'PostgreSQL',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg',
    category: 'backend'
  },
  {
    name: 'MySQL',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',
    category: 'backend'
  },
  {
    name: 'Supabase',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/supabase/supabase-original.svg',
    category: 'backend'
  },
  {
    name: 'RabbitMQ',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/rabbitmq/rabbitmq-original.svg',
    category: 'backend'
  },
  {
    name: 'Jest',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jest/jest-plain.svg',
    category: 'testing'
  },
  {
    name: 'Clean Code',
    icon: 'https://via.placeholder.com/64x64/4F46E5/ffffff?text=CC',
    category: 'practices'
  },
  {
    name: 'Clean Architecture',
    icon: 'https://via.placeholder.com/64x64/7C3AED/ffffff?text=CA',
    category: 'practices'
  },
  {
    name: 'Git',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
    category: 'tools'
  },
  {
    name: 'GitHub',
    icon: '/akar-icons_github-fill.svg',
    category: 'tools'
  },
  {
    name: 'GitLab',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/gitlab/gitlab-original.svg',
    category: 'tools'
  },
  {
    name: 'Docker',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg',
    category: 'tools'
  },
  {
    name: 'Vercel',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg',
    category: 'tools'
  },
  {
    name: 'VSCode',
    icon: '/vscode-icons_file-type-vscode.svg',
    category: 'tools'
  }
];

export const PROJECTS: Project[] = [
  {
    id: '13',
    title: 'SalesFlow',
    categories: ['frontend', 'backend'],
    image: '/salesflow.png',
    url: 'https://github.com/santosdlaysa/salesflow',
    technologies: ['C#', 'ASP.NET Core', 'PostgreSQL', 'React', 'TypeScript'],
    description: 'Sistema de vendas e estoque com API REST em C# (JWT, perfis de acesso, auditoria, relatórios financeiros e testes xUnit) e painel em React.'
  },
  {
    id: '12',
    title: 'Vértice Motors',
    categories: ['frontend'],
    image: '/vertice-motors.svg',
    url: 'https://vertice-motors.laysadiniz.chatgpt.site/',
    description: 'Site de vendas de carros por vendedor, com apresentação de veículos para facilitar a escolha do próximo carro.'
  },
  {
    id: '1',
    title: 'Daex.online',
    categories: ['frontend', 'backend'],
    image: '/daex.png',
    url: 'https://daex.online',
    technologies: ['React', 'TypeScript', 'Tailwind CSS'],
    description: 'Sistema de venda de produtos online com catálogo dinâmico e experiência de compra moderna.'
  },
  {
    id: '2',
    title: 'Lumera Fest',
    categories: ['frontend', 'backend'],
    image: '/img_6.png',
    url: 'https://lumerafest.online/events/',
    technologies: ['React', 'TypeScript', 'Tailwind CSS'],
    description: 'Sistema de vendas de ingressos de festas e eventos com interface moderna e experiência de compra simplificada.'
  },
  {
    id: '3',
    title: 'Agronet',
    categories: ['frontend', 'backend'],
    image: '/agronet.png',
    url: 'https://agronet.vercel.app/login',
    technologies: ['React', 'TypeScript', 'Tailwind CSS'],
    description: 'Sistema de gestão agrícola com interface moderna para controle e monitoramento de atividades rurais.'
  },
  {
    id: '4',
    title: 'AgendaMais',
    categories: ['frontend', 'backend'],
    image: '/orgenyxapp.png',
    url: 'https://agendamais-x19j.vercel.app/',
    technologies: ['React', 'TypeScript', 'Tailwind CSS'],
    description: 'Sistema de agendamento online moderno e intuitivo para gerenciar compromissos e horários de forma eficiente.'
  },
  {
    id: '5',
    title: 'AgendaMais',
    categories: ['frontend', 'backend'],
    image: '/web.png',
    url: 'https://web-agendamais-6fmq.vercel.app/',
    technologies: ['React', 'TypeScript', 'Tailwind CSS'],
    description: 'Site de marketing do Sistema de agendamento online'
  },
  {
    id: '6',
    title: 'Suite Landing Page',
    categories: ['frontend'],
    image: '/preview.jpg',
    url: 'https://santosdlaysa.github.io/suite-landing-page-a/',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    description: 'Landing page moderna e responsiva com design elegante e animações suaves.'
  },
  {
    id: '7',
    title: 'Newsletter Email',
    categories: ['frontend'],
    image: '/desktop-design.jpg',
    url: 'https://santosdlaysa.github.io/Newsletter-one/',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    description: 'Sistema de newsletter com validação de formulário e design responsivo.'
  },
  {
    id: '8',
    title: 'Site de Recrutamento',
    categories: ['frontend'],
    image: '/visualpage.png',
    url: 'https://santosdlaysa.github.io/website/',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    description: 'Plataforma de recrutamento com interface intuitiva e funcionalidades avançadas.'
  },
  {
    id: '9',
    title: 'Site de Estética',
    categories: ['frontend'],
    image: '/Imagem-login.png',
    url: 'https://santosdlaysa.github.io/tela-de-login/',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    description: 'Sistema de login para clínica de estética com design moderno e seguro.'
  },
  {
    id: '10',
    title: 'Relógio Digital',
    categories: ['frontend'],
    image: '/relogio.png',
    url: 'https://santosdlaysa.github.io/RelogioDigital/',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    description: 'Relógio digital interativo com múltiplos fusos horários e cronômetro.'
  },
  {
    id: '11',
    title: 'Todo List',
    categories: ['frontend'],
    image: '/todolist.png',
    url: 'https://santosdlaysa.github.io/Todo-list/',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    description: 'Aplicativo de lista de tarefas com funcionalidades de adicionar, editar e excluir.'
  }
];

export const APPS: AppItem[] = [
  {
    id: '1',
    title: 'Orgenyx',
    image: '/orgenyxapp.png',
    url: 'https://apps.apple.com/br/app/orgenyx/id6760567600',
    playStoreUrl: 'https://play.google.com/store/apps/details?id=com.orgenyx',
    technologies: ['React Native', 'TypeScript'],
    platform: 'iOS & Android',
    description: 'Aplicativo de organização de tarefas e produtividade diária, com categorização de atividades e acompanhamento de progresso.'
  },
  {
    id: '2',
    title: 'Doce Preço',
    image: '/screendocepreco.png',
    icon: '/icondocepreco.png',
    url: 'https://apps.apple.com/us/app/docepre%C3%A7o/id6761034172',
    technologies: ['React Native', 'TypeScript'],
    platform: 'iOS',
    description: 'Aplicativo para comparação e acompanhamento de preços de produtos, ajudando o consumidor a encontrar as melhores ofertas.'
  },
  {
    id: '3',
    title: 'Organiza Ela',
    image: '/3.jpeg',
    url: 'https://apps.apple.com/us/app/organiza-ela/id6772197107',
    technologies: ['Flutter'],
    platform: 'iOS',
    description: 'Aplicativo de organização pessoal voltado para todos os públicos, com funcionalidades para gerenciar tarefas e rotinas do dia a dia.'
  }
];
