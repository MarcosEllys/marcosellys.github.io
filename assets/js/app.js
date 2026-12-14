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
      Full Stack Software Engineer and Specialist with over 12 years of experience in software development, application architecture, technical refinement, and system integrations in high-complexity environments. Holding a postgraduate degree in Software Engineering from PUC Minas, working across multiple stacks—notably Java (Spring Boot), TypeScript/Angular, Node.js, and relational databases (PostgreSQL, Oracle)—as well as distributed systems built on messaging (RabbitMQ) and microservices. Integrates AI tools into the engineering workflow to accelerate technical refinement, code generation and refactoring, testing, and troubleshooting, while upholding technical rigor, scalability, and maintainability.
    `,
    `
      Engenheiro de Software Full Stack e Especialista com mais de 12 anos de experiência em desenvolvimento, arquitetura de aplicações, refinamento técnico e integrações em ambientes de alta complexidade. Pós-graduado em Engenharia de Software pela PUC Minas, atua com múltiplas stacks — com destaque para Java (Spring Boot), TypeScript/Angular, Node.js e bancos relacionais (PostgreSQL, Oracle) — e sistemas distribuídos baseados em mensageria (RabbitMQ) e microsserviços. Integra ferramentas de IA ao fluxo de engenharia para acelerar refinamentos, geração e refatoração de código, testes e diagnósticos, mantendo rigor técnico, escalabilidade e manutenibilidade.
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
    'SUAS (Single Social Assistance System)',
    'SUAS (Sistema Único de Assistência Social)'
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
    "Acted as lead developer, defining the application's technology stack and design patterns.",
    'Atuou como desenvolvedor líder, definindo a stack tecnológica e os padrões de projeto da aplicação.'
  ],
  descriptionBusinessOneRef2: [
    'Developed web solutions using PHP and front-end technologies.',
    'Desenvolveu soluções web utilizando PHP e tecnologias front-end.'
  ],
  descriptionBusinessTwoDescription3: [
    'Full Developer (Full Stack / Back-end / Front-end)',
    'Desenvolvedor Pleno (Full Stack / Back-end / Front-end)'
  ],
  descriptionBusinessTwoDescription3Start: [
    'March 2016',
    'Março de 2016'
  ],
  descriptionBusinessTwoDescription3End: [
    'February 2020',
    'Fevereiro de 2020'
  ],
  descriptionBusinessTwoRef3_1: [
    'Worked on Full Stack solutions and provided technical leadership for CRM and FTTH network monitoring systems, integrating services and evolving applications using Node.js, TypeScript, Angular, and data visualizations (D3.js, GeoJSON).',
    'Atuou em soluções Full Stack e liderança técnica no CRM e em sistemas de monitoramento de rede FTTH, integrando serviços e evoluindo aplicações com Node.js, TypeScript, Angular e visualizações de dados (D3.js, GeoJSON).'
  ],
  descriptionBusinessTwoRef3_2: [
    'Structured authentication and authorization flows, validated new technologies, and conducted code reviews to enhance the quality of deliverables.',
    'Estruturou fluxos de autenticação e autorização, validou novas tecnologias e conduziu revisões de código para elevar a qualidade das entregas.'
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
    'Directed implementations and integrations across multiple teams, including centralized Single Sign-On (SSO), corporate chat (Rocket.Chat), and Server-Driven UI dashboards.',
    'Direcionou implementações e integrações em múltiplas equipes, incluindo SSO (Single Sign-On) centralizado, chat corporativo (Rocket.Chat) e Dashboards em Server-Driven UI.'
  ],
  descriptionBusinessTwoRef4_2: [
    'Co-created and evolved the shared library of components, styles, services, and authorization, which was adopted across all teams.',
    'Co-criou e evoluiu a biblioteca compartilhada de componentes, estilos, serviços e autorização adotada transversalmente pelos times.'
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
  descriptionBusinessThreeRef1: [
    'Worked in the new technologies sector as part of a multidisciplinary team, developing full-stack solutions using Java and TypeScript for platforms focused on telemedicine, medical history taking (anamnesis), and patient monitoring.',
    'Atuou no setor de novas tecnologias em time multidisciplinar, desenvolvendo soluções full stack com Java e TypeScript para plataformas de telemedicina, anamnese e acompanhamento de pacientes.'
  ],
  descriptionBusinessThreeRef2: [
    'Participated in the creation and evolution of clinical documentation workflows and document-generation tools, as well as integrations with prescription systems.',
    'Participou da criação e evolução de fluxos de documentação clínica e ferramentas geradoras de documentos, além de integrações com sistemas de receituário.'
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
  descriptionBusinessFourRef1: [
    'Served as an Angular specialist, designing and evolving multi-library architectures and shared standards across multiple applications.',
    'Atuou como especialista em Angular, projetando e evoluindo arquiteturas multi-libs e padrões compartilhados entre múltiplas aplicações.'
  ],
  descriptionBusinessFourRef2: [
    'Developed and architected full-stack solutions for distributed systems using Java, TypeScript, microservices, messaging with RabbitMQ, and PostgreSQL, ensuring integration and resilience across services.',
    'Desenvolveu e arquitetou soluções full stack em sistemas distribuídos utilizando Java, TypeScript, microsserviços, mensageria com RabbitMQ e PostgreSQL, garantindo integração e resiliência entre serviços.'
  ],
  descriptionBusinessFourRef3: [
    'Led the evolution of mobile applications using Ionic and strengthened the quality strategy by expanding manual, unit, and integration testing.',
    'Conduziu a evolução de aplicações mobile com Ionic e fortaleceu a estratégia de qualidade por meio da ampliação de testes manuais, unitários e de integração.'
  ],
  descriptionBusinessFourRef4: [
    'Applied technical refinement and AI-assisted development tools across the software lifecycle to accelerate solution design, refactoring, and diagnostics.',
    'Aplicou refinamento técnico e ferramentas de IA no ciclo de desenvolvimento para acelerar desenho de soluções, refatoração e diagnósticos.'
  ],
  descriptionBusinessFourRef5: [
    'Actively participated in technology and front-end guilds, fostering technical alignment, reviewing best practices, and facilitating knowledge sharing across teams.',
    'Participou ativamente das guilds de tecnologia e front-end, promovendo alinhamento técnico, revisão de boas práticas e disseminação de conhecimento entre equipes.'
  ],
  talent: [
    'Hard Skills',
    'Habilidades Técnicas'
  ],
  talent1: [
    'Architecture, Messaging & AI',
    'Arquitetura, Mensageria e IA'
  ],
  talent1Description: [
    'Distributed systems, microservices, messaging (RabbitMQ), integrations, SSO, Server-Driven UI, multi-lib architectures, technical refinement, testing (unit/integration), and the use of AI in the development lifecycle.',
    'Sistemas distribuídos, microsserviços, mensageria (RabbitMQ), integrações, SSO, Server-Driven UI, arquiteturas multi-libs, refinamento técnico, testes (unitários/integração) e uso de IA no ciclo de desenvolvimento.'
  ],
  talent2: [
    'Back-end & Data',
    'Back-end e Dados'
  ],
  talent2Description: [
    'Java (Spring Boot, JUnit), Node.js (Express, Adonis, Hapi, Meteor), PostgreSQL, Oracle, and Redis (previous experience with PHP/Laravel, Perl, and Firebase).',
    'Java (Spring Boot, JUnit), Node.js (Express, Adonis, Hapi, Meteor), PostgreSQL, Oracle e Redis (vivência anterior com PHP/Laravel, Perl e Firebase).'
  ],
  talent3: [
    'Front-end & Mobile',
    'Front-end e Mobile'
  ],
  talent3Description: [
    'TypeScript, JavaScript (ES6+), Angular, Ionic, HTML5, CSS3 (SCSS, LESS, Grid/Flexbox), and data visualization (D3.js, Highcharts, Chart.js, GeoJSON) (previous experience with AngularJS, ExtJS, Backbone, and jQuery).',
    'TypeScript, JavaScript (ES6+), Angular, Ionic, HTML5, CSS3 (SCSS, LESS, Grid/Flexbox) e visualização de dados (D3.js, Highcharts, Chart.js, GeoJSON) (vivência anterior com AngularJS, ExtJS, Backbone e jQuery).'
  ],
  talent4: [
    'Infrastructure & Tools',
    'Infraestrutura e Ferramentas'
  ],
  talent4Description: [
    'Docker, Kubernetes, Linux (Ubuntu, Debian, CentOS), Nginx, Apache, Git (GitHub, GitLab, Bitbucket), Jira, IntelliJ IDEA, VS Code, and DBeaver/DataGrip.',
    'Docker, Kubernetes, Linux (Ubuntu, Debian, CentOS), Nginx, Apache, Git (GitHub, GitLab, Bitbucket), Jira, IntelliJ IDEA, VS Code e DBeaver/DataGrip.'
  ],
  formation: [
    'Education',
    'Formação Acadêmica'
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
    'Especialista em ferramentas computacionais e metodologias de projetos na produção de sistemas, aplicando linguagens de programação e práticas de engenharia com foco em qualidade, usabilidade, integridade e segurança.'
  ],
  courses: [
    'Certifications & Additional Training',
    'Certificações e Formações Complementares'
  ],
  courseOne: [
    'Scrum Fundamentals Certified, ',
    'Scrum Fundamentals Certified, '
  ],
  courseOneDate: [
    'June 2021',
    'Junho de 2021'
  ],
  courseOneDescription: [
    'Covers core Scrum concepts from the SBOK® Guide and how the framework supports successful project delivery.',
    'Aborda os conceitos centrais do Scrum segundo o guia SBOK® e como o framework apoia a entrega de projetos.'
  ],
  courseTwo: [
    'DevOps & Agile Culture, ',
    'DevOps & Agile Culture, '
  ],
  courseTwoDate: [
    'July 2021',
    'Julho de 2021'
  ],
  courseTwoDescription: [
    'Covers DevOps practices, continuous delivery, and cultural alignment between development and operations teams.',
    'Aborda práticas DevOps, entrega contínua e alinhamento cultural entre desenvolvimento e operações.'
  ],
  courseThree: [
    'Kubernetes: Pods, Services and ConfigMaps, ',
    'Kubernetes: Pods, Services e ConfigMaps, '
  ],
  courseThreeDate: [
    'April 2022',
    'Abril de 2022'
  ],
  courseThreeDescription: [
    'Covers Kubernetes architecture, managing Pods with kubectl, and configuring environments with ConfigMaps.',
    'Aborda arquitetura Kubernetes, gerenciamento de Pods com kubectl e configuração de ambientes com ConfigMaps.'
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
  document.documentElement.lang = isPortuguese ? 'pt-BR' : 'en';
  Object.keys(configs).forEach(function (key) {
    state[key] = configs[key][index];
  });
};

const changeLang = function () {
  isPortuguese = !isPortuguese;
  applyLang();
};

applyLang();
