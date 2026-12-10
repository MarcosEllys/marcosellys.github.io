let isPortuguese = false;

const configs = {
  language: [
    'EN',
    'BR'
  ],
  role: [
    'Software Engineer',
    'Engenheiro de Software'
  ],
  me: [
    'About',
    'Sobre'
  ],
  projects: [
    'Projects',
    'Projetos'
  ],
  description: [
    `
      Full Stack Software Engineer with a degree in Systems Analysis and Development from Centro Universitário Vale do Salgado (UniVS), backed by solid Back-end experience (Node.js and PostgreSQL) and extensive expertise across the evolution of Front-end development — from jQuery, ExtJS, Backbone, and AngularJS to modern Angular.
      <br>
      Working in cross-functional teams focused on Java (Spring Boot), Oracle, and Angular, I combine the maturity of the Java ecosystem with the reactive programming and Object-Oriented capabilities of modern Angular — supercharging my daily workflow with AI tools integrated across the development lifecycle, from technical refinement and code generation to test automation, to deliver scalable, efficient, and maintainable applications.
    `,
    `
      Engenheiro de Software Full Stack, graduado em Análise e Desenvolvimento de Sistemas pelo Centro Universitário Vale do Salgado (UniVS), com sólida experiência em Back-end (Node.js e PostgreSQL) e ampla vivência na evolução do Front-end — passando por jQuery, ExtJS, Backbone e AngularJS até o Angular moderno.
      <br>
      Atuando em times multidisciplinares com foco em Java (Spring Boot), Oracle e Angular, uno a maturidade do ecossistema Java aos recursos de programação reativa e Orientação a Objetos das versões mais recentes do Angular — potencializando meu fluxo diário com ferramentas de IA integradas ao ciclo de desenvolvimento, desde o refinamento técnico e geração de código até a automação de testes, para entregar aplicações escaláveis, eficientes e fáceis de manter.
    `
  ],
  level: [
    'Experience',
    'Experiência'
  ],
  roleOne: [
    'Software Engineer,',
    'Engenheiro de Software,'
  ],
  roleOneOrg: [
    'SUAC (Single Social Assistance System)',
    'SUAC (Sistema Único de Assistência Social)'
  ],
  startDateOne: [
    'February 2014',
    'Fevereiro de 2014'
  ],
  endDateOne: [
    'December 2014',
    'Dezembro de 2014'
  ],
  descriptionBusinessOneRef1: [
    'Lead developer responsible for the stack of technologies and design patterns.',
    'Desenvolvedor líder responsável pela stack de tecnologias e padrões de design.'
  ],
  descriptionBusinessOneRef2: [
    'Worked as a PHP developer and with web technologies.',
    'Trabalhou como desenvolvedor PHP e com tecnologias web.'
  ],
  descriptionBusinessTwo: [
    'Brisanet is the 5th largest internet provider in Brazil.',
    'A Brisanet é a 5ª maior provedora de internet do Brasil.'
  ],
  descriptionBusinessTwoDescription1: [
    'Junior Software Developer',
    'Desenvolvedor de Software Junior'
  ],
  descriptionBusinessTwoDescription1Start: [
    'March 2015',
    'Março de 2015'
  ],
  descriptionBusinessTwoDescription1End: [
    'February 2016',
    'Fevereiro de 2016'
  ],
  descriptionBusinessTwoRef1_1: [
    '- Working as a Front-end developer using the ExtJS framework, I was responsible for developing OTT middleware applications for IPTV and online platform management, including features such as registration and management of channels, packages, covers, descriptions, and programming guides.',
    '- Trabalhando como Front-end utilizando o framework ExtJS, fui responsável por desenvolver aplicações middleware OTT para IPTV e gerenciamento de plataforma online, incluindo funcionalidades como cadastro e gerenciamento de canais, pacotes, capas, descrições e guias de programação.'
  ],
  descriptionBusinessTwoRef1_2: [
    '- Responsible for performing functional testing, usability testing, and integration testing.',
    '- Responsável por realizar testes funcionais, testes de usabilidade e testes de integração.'
  ],
  descriptionBusinessTwoRef1_3: [
    '- Responsible for implementing new features, improvements, and bug fixes.',
    '- Responsável por implementar novas funcionalidades, melhorias e correções de bugs.'
  ],
  descriptionBusinessTwoRef1_4: [
    '- Responsible for training and enabling platform administrators to operate with autonomy, flexibility, and agility.',
    '- Responsável por treinar e capacitar administradores da plataforma para que pudessem atuar com autonomia, flexibilidade e agilidade.'
  ],
  descriptionBusinessTwoDescription2: [
    'Mid-Level Front-end Developer',
    'Desenvolvedor Front-end Pleno'
  ],
  descriptionBusinessTwoDescription2Start: [
    'March 2016',
    'Março de 2016'
  ],
  descriptionBusinessTwoDescription2End: [
    'February 2018',
    'Fevereiro de 2018'
  ],
  descriptionBusinessTwoRef2_1: [
    '- Front-end developer working on fixing, creating, and improving components and processes using AngularJS and ExtJS.',
    '- Desenvolvedor Front-end atuando na correção, criação e melhoria de novos componentes e processos utilizando AngularJS e ExtJS.'
  ],
  descriptionBusinessTwoRef2_2: [
    '- Responsible for structuring and implementing the authentication and authorization system.',
    '- Responsável por estruturar e implementar o sistema de autenticação e autorização.'
  ],
  descriptionBusinessTwoRef2_3: [
    '- Responsible for implementing reports and dashboards with charts, tables, and lists using GeoJSON, D3.js, and jsPDF.',
    '- Responsável por implementar relatórios e dashboards com gráficos, tabelas e listas utilizando GeoJSON, D3.js e jsPDF.'
  ],
  descriptionBusinessTwoRef2_4: [
    '- Responsible for conducting code reviews.',
    '- Responsável por realizar revisão de código.'
  ],
  descriptionBusinessTwoDescription3: [
    'Mid-Level Full Stack / Back-end Developer',
    'Desenvolvedor Full Stack / Back-end Pleno'
  ],
  descriptionBusinessTwoDescription3Start: [
    'March 2018',
    'Março de 2018'
  ],
  descriptionBusinessTwoDescription3End: [
    'February 2020',
    'Fevereiro de 2020'
  ],
  descriptionBusinessTwoRef3_1: [
    '- Primarily using Node.js, TypeScript, Angular, and Perl, I worked across multiple projects adding features and building integrations.',
    '- Utilizando principalmente Node.js, TypeScript, Angular e Perl, atuei em vários projetos adicionando funcionalidades e realizando integrações.'
  ],
  descriptionBusinessTwoRef3_2: [
    '- Developer responsible for researching, testing, validating, and implementing new technologies and tools.',
    '- Desenvolvedor responsável por pesquisar, testar, validar e implementar novas tecnologias e ferramentas.'
  ],
  descriptionBusinessTwoRef3_3: [
    '- Working across multiple teams, contributed to the CRM project managing the customer lifecycle, ticket interactions, and FTTH network equipment.',
    '- Atuando em múltiplos times, contribuí para o projeto de CRM que gerenciava o ciclo de vida dos clientes, interações via chamados e equipamentos da rede FTTH.'
  ],
  descriptionBusinessTwoRef3_4: [
    '- Developer on the FTTH network monitoring project, tracking ONU (Optical Network Unit) status, PON, and OLT slots.',
    '- Desenvolvedor no projeto de monitoramento da rede FTTH, acompanhando o status das ONUs (Optical Network Unit), PON e slots das OLTs.'
  ],
  descriptionBusinessTwoRef3_5: [
    '- Technical lead on the CRM project, collaborating with stakeholders and team members on feature delivery and bug fixes.',
    '- Líder técnico do projeto de CRM, atuando com stakeholders e demais envolvidos na entrega de funcionalidades e correções.'
  ],
  descriptionBusinessTwoDescription4: [
    'Specialist Systems Developer',
    'Desenvolvedor de Sistemas Especialista'
  ],
  descriptionBusinessTwoDescription4Start: [
    'March 2020',
    'Março de 2020'
  ],
  descriptionBusinessTwoDescription4End: [
    'June 2021',
    'Junho de 2021'
  ],
  descriptionBusinessTwoRef4_1: [
    '- Acting as a specialist developer across multiple teams to guide implementations and support new integrations.',
    '- Atuando como desenvolvedor especialista em várias equipes, direcionando implementações e apoiando novas integrações.'
  ],
  descriptionBusinessTwoRef4_2: [
    '- Implemented and integrated the company internal chat using Rocket.Chat.',
    '- Atuei na implementação e integração do chat interno da empresa utilizando Rocket.Chat.'
  ],
  descriptionBusinessTwoRef4_3: [
    '- Using Kanban, worked directly on the SSO (Single Sign-On) project and helped teams unify and centralize user sessions.',
    '- Utilizando Kanban, atuei diretamente no desenvolvimento do projeto SSO (Single Sign-On), auxiliando as equipes na integração para unificar e centralizar a sessão dos usuários.'
  ],
  descriptionBusinessTwoRef4_4: [
    '- Part of the team that built and maintained the shared styles, components, services, and authorization library used across teams.',
    '- Integrei a equipe que criou e evoluiu a biblioteca compartilhada de estilos, componentes, serviços e autorização utilizada por todas as equipes.'
  ],
  descriptionBusinessTwoRef4_5: [
    '- Part of the team that designed, built, and evolved the Server-Driven UI Dashboards system for reports, cards, and charts.',
    '- Fiz parte do time que projetou, implementou e evoluiu o sistema de Dashboards Server-Driven UI para relatórios, cards e gráficos.'
  ],
  roleThree: [
    'Software Engineer,',
    'Engenheiro de Software,'
  ],
  startDateThree: [
    'July 2021',
    'Julho de 2021'
  ],
  endDateThree: [
    'November 2021',
    'Novembro de 2021'
  ],
  descriptionBusinessThree: [
    'Business group focused on agility, productivity, and innovation.',
    'Grupo empresarial focado em agilidade, produtividade e inovação.'
  ],
  descriptionBusinessThreeRef1: [
    'Member of the new technologies unit working on complex and innovative projects.',
    'Membro do setor de novas tecnologias, atuando em projetos complexos e inovadores.'
  ],
  descriptionBusinessThreeRef2: [
    'Works in a cross-functional team.',
    'Atua em um time multidisciplinar.'
  ],
  descriptionBusinessThreeRef3: [
    'Works as a full stack developer using Java and TypeScript.',
    'Atua como desenvolvedor full stack utilizando Java e TypeScript.'
  ],
  roleFour: [
    'Full Stack Specialist,',
    'Especialista Full Stack,'
  ],
  startDateFour: [
    'November 2021',
    'Novembro de 2021'
  ],
  endDateFour: [
    'December 2026',
    'Dezembro de 2026'
  ],
  descriptionBusinessFour: [
    'TOTVS is the largest technology company in Brazil.',
    'A TOTVS é a maior empresa de tecnologia do Brasil.'
  ],
  descriptionBusinessFourRef1: [
    'Angular Specialist responsible for evolving multi-library architectures.',
    'Especialista em Angular responsável por evoluir arquiteturas multi-libs.'
  ],
  descriptionBusinessFourRef2: [
    'Works as a full stack developer using mainly Java, TypeScript, Microservices, RabbitMQ, and PostgreSQL.',
    'Atua como desenvolvedor full stack utilizando principalmente Java, TypeScript, Microservices, RabbitMQ e PostgreSQL.'
  ],
  descriptionBusinessFourRef3: [
    'Works on evolving mobile applications with Ionic.',
    'Atua na evolução de aplicações mobile com Ionic.'
  ],
  descriptionBusinessFourRef4: [
    'Collaborates to maintain and improve manual, unit, and integration tests and workflows.',
    'Colabora para manter e melhorar processos e testes manuais, unitários e de integração.'
  ],
  descriptionBusinessFourRef5: [
    'Member of the technology and front-end guilds.',
    'Membro das guilds de tecnologia e front-end.'
  ],
  talent: [
    'Hard Skills',
    'Habilidades técnicas'
  ],
  talent1: [
    'Web Platform',
    'Plataforma Web'
  ],
  talent2: [
    'Backend',
    'Backend'
  ],
  talent3: [
    'Operations',
    'Operações'
  ],
  talent4: [
    'Tooling',
    'Ferramentas'
  ],
  talentDescribeTwo: [
    'Servers (Apache, Nginx).',
    'Servidores (Apache, Nginx).'
  ],
  talentDescribeThree: [
    'Databases (Oracle 11g, Postgres, Redis, Firebase).',
    'Bancos de Dados (Oracle 11g, Postgres, Redis, Firebase).'
  ],
  talentDescribeFive: [
    'Tracking (GitHub, Bitbucket, Jira, GitLab).',
    'Rastreamento (GitHub, Bitbucket, Jira, GitLab).'
  ],
  talentDescribeSix: [
    'Editors (VS Code, IntelliJ, Sublime Text).',
    'Editores (VS Code, IntelliJ, Sublime Text).'
  ],
  talentDescribeSeven: [
    'Database administration (pgAdmin 3 and 4, DBeaver, DataGrip).',
    'Administração de banco de dados (pgAdmin 3 e 4, DBeaver, DataGrip).'
  ],
  formation: [
    'Education',
    'Educação'
  ],
  roleName: [
    'Systems Analyst and Developer, ',
    'Analista de Sistemas e Desenvolvedor, '
  ],
  graduatedDate: [
    'Graduated in 2014',
    'Graduado em 2014'
  ],
  skillsDescritption: [
    'Specialist in computational tools and project methodologies in systems production, applying programming languages and engineering practices with attention to quality, usability, robustness, integrity, and security.',
    'Especialista em ferramentas computacionais e metodologias de projetos na produção de sistemas, aplicando linguagens de programação e práticas de engenharia com foco em qualidade, usabilidade, robustez, integridade e segurança.'
  ],
  courseOne: [
    'Remote Team Management, ',
    'Gestão de Equipes Remotas, '
  ],
  courseOneDate: [
    'May 2021',
    'Maio de 2021'
  ],
  courseOneDescription: [
    'Course focused on concepts, tools, and techniques for effectively managing remote teams.',
    'Curso focado em conceitos, ferramentas e técnicas para gerenciar equipes remotas de forma efetiva.'
  ],
  courseTwo: [
    'Scrum Fundamentals Certified, ',
    'Scrum Fundamentals Certified, '
  ],
  courseTwoDate: [
    'June 2021',
    'Junho de 2021'
  ],
  courseTwoDescription: [
    'Covers core Scrum concepts from the SBOK® Guide and how the framework supports successful project delivery.',
    'Aborda os conceitos centrais do Scrum segundo o guia SBOK® e como o framework apoia a entrega de projetos.'
  ],
  courseThree: [
    'DevOps & Agile Culture, ',
    'DevOps & Agile Culture, '
  ],
  courseThreeDate: [
    'July 2021',
    'Julho de 2021'
  ],
  courseThreeDescription: [
    'Covers DevOps practices, continuous delivery, and cultural alignment between development and operations teams.',
    'Aborda práticas DevOps, entrega contínua e alinhamento cultural entre desenvolvimento e operações.'
  ],
  courseFour: [
    'Kubernetes: Pods, Services and ConfigMaps, ',
    'Kubernetes: Pods, Services e ConfigMaps, '
  ],
  courseFourDate: [
    'April 2022',
    'Abril de 2022'
  ],
  courseFourDescription: [
    'Covers Kubernetes architecture, managing Pods with kubectl, and configuring environments with ConfigMaps.',
    'Aborda arquitetura Kubernetes, gerenciamento de Pods com kubectl e configuração de ambientes com ConfigMaps.'
  ],
  courseFive: [
    'Remote Management, ',
    'Gestão Remota, '
  ],
  courseFiveDate: [
    'July 2022',
    'Julho de 2022'
  ],
  courseFiveDescription: [
    'Best practices and tools for effective remote management and steady progress across team projects.',
    'Boas práticas e ferramentas para gestão remota eficaz e avanço consistente nos projetos das equipes.'
  ],
  courseSix: [
    'Smart Productivity, ',
    'Produtividade Inteligente, '
  ],
  courseSixDate: [
    'February 2023',
    'Fevereiro de 2023'
  ],
  courseSixDescription: [
    'Practical approaches to organization and productivity applicable to professional, academic, and daily routines.',
    'Abordagem prática de organização e produtividade aplicável ao dia a dia profissional, acadêmico e pessoal.'
  ],
  courseSeven: [
    'Security Champion - Specialist, ',
    'Security Champion - Specialist, '
  ],
  courseSevenDate: [
    'June 2026',
    'Junho de 2026'
  ],
  courseSevenDescription: [
    'TOTVS Security Champions Program Recognition – Completed training modules in Introduction to PCI-DSS, IAM Concepts, Security Architecture, and Vulnerability Management.',
    'Reconhecimento do Programa Security Champions da TOTVS – Módulos de treinamento concluídos em Introdução ao PCI-DSS, Conceitos de IAM, Arquitetura de Segurança e Gestão de Vulnerabilidades.'
  ],
  postGraduateTitle: [
    'Software Engineering, ',
    'Engenharia de Software, '
  ],
  postGraduateDate: [
    'Postgraduate in March 2024',
    'Pós-graduado em março de 2024'
  ],
  postGraduateDescritption: [
    'Postgraduate specialization in Software Engineering.',
    'Pós-graduação lato sensu em Engenharia de Software.'
  ],
  descriptionOpenSource: [
    'Experienced with open source and private repositories, including contributions to community and company projects such as Globo.com.',
    'Com experiência em projetos open source e privados, já contribuí para projetos da comunidade e de empresas como a Globo.com.'
  ],
  descriptionOpenSourceOne: [
    'A Newman HTML report template containing request and response details (body and HTTP headers), similar to the legacy Newman v2 -O out output.',
    'Modelo de relatório HTML para Newman com detalhes de request e response (body e headers HTTP), semelhante à saída da opção -O out do Newman v2.'
  ],
  descriptionOpenSourceOneRef1: [
    'Simple interface featuring a dashboard and search filters.',
    'Interface simples com dashboard e filtros de busca.'
  ]
};

const render = function (viewState) {
  Object.keys(configs).forEach(function (key) {
    const el = document.querySelector('[data-binding="' + key + '"]');
    if (el) {
      el.innerHTML = viewState[key];
    }
  });
};

const state = new Proxy({}, {
  set(target, property, value) {
    target[property] = value;
    render(target);
    return true;
  }
});

const applyLang = function () {
  const index = Number(isPortuguese);
  Object.keys(configs).forEach(function (key) {
    state[key] = configs[key][index];
  });
};

const changeLang = function () {
  isPortuguese = !isPortuguese;
  applyLang();
};

applyLang();