// Single source for both CVs. A value of the form { dev, devops } differs per role; anything else is shared.

export const person = {
  name: 'Ezra Adriadi Putranto',
  location: 'Jakarta, Indonesia',
  photo: '/photo.webp',
  linkedin: 'https://www.linkedin.com/in/ezra-adriadi-putranto-b62a011aa',
  github: 'https://github.com/amakuraks',
};

export const roles = {
  dev: {
    headline: 'Software Engineer | Full-Stack Developer',
    summary:
      'Software engineer with 8 years of experience in IT, combining infrastructure administration with full-stack web application development. Experienced in designing and building web applications, internal systems, REST APIs, system integrations, workflow automation, and database-driven applications using PHP/Laravel, JavaScript, React.js, Vue.js, MySQL, and PostgreSQL. Experienced in production system maintenance, cloud infrastructure, and adapting to different technology stacks.',
  },
  devops: {
    headline: 'DevOps Engineer | Infrastructure & Cloud Operations',
    summary:
      'IT professional with 8 years of experience across infrastructure administration and full-stack development. Experienced in Linux server administration, private cloud environments (OpenStack-based), virtualization (Hyper-V), networking, and production operations. Currently involved in managing application infrastructure alongside software development, with hands-on experience in Docker, Bitbucket CI/CD pipelines, and infrastructure monitoring. Combines infrastructure and software development expertise to support application deployment, automation, and system reliability.',
  },
};

export const experience = [
  {
    title: 'Full-Stack Developer',
    company: 'PT Bangun Abadi Teknologi Indonesia',
    start: '2022-05',
    end: null,
    bullets: {
      dev: [
        'Designed and developed full-stack web applications using Laravel, JavaScript, MySQL, PostgreSQL, and REST APIs to automate business workflows and improve operational efficiency.',
        'Developed and integrated application features based on user requirements, maintaining both frontend interfaces and backend services.',
        'Maintained existing systems, and implemented feature updates based on user requirements.',
        'Increased reporting speed by 30–40% and reduced the risk of human error.',
        'Reduced financial team workflow steps by up to 50% through system integration.',
      ],
      devops: [
        'Develop and maintain full-stack web applications using Laravel, JavaScript, MySQL, PostgreSQL, and REST APIs.',
        'Implement application integrations to automate business workflows and improve operational efficiency.',
        'Implement CI/CD automation using Bitbucket Pipelines to build Docker container images and publish them to a self-hosted container registry.',
        'Work with Dockerfiles and Docker Compose to containerize applications and configure basic container networking and persistent storage.',
        'Deploy applications to various infrastructures ranging from conventional virtual machines to Kubernetes in OpenStack.',
        'Maintain existing production applications, troubleshoot technical issues, and implement system improvements.',
        'Improve reporting performance by 30–40% through application and workflow optimization.',
        'Reduce financial team workflow steps by up to 50% through system integration and automation.',
      ],
    },
  },
  {
    title: 'IT Development (Part-Time)',
    company: 'PT Digital Masif Suara Visual (DMASIV)',
    start: '2025-01',
    end: '2026-12',
    bullets: {
      dev: [
        'Developed and maintained a web-based music aggregation and publishing platform using Laravel and JavaScript for release verification and publishing workflows.',
        'Developed an automated streaming revenue processing system to calculate and distribute royalties between artists and the platform.',
        'Added new features, maintained the system, and troubleshot application issues.',
        'Managed servers and hosting to ensure application stability and minimize downtime.',
      ],
      devops: [
        'Maintain application servers (Plesk) and hosting environments to support application availability and operational stability.',
        'Develop and maintain a web-based music aggregation and publishing platform using Laravel and JavaScript.',
        'Develop automated streaming revenue processing systems to calculate and distribute royalties between artists and the platform.',
        'Troubleshoot application and production issues across application and server environments.',
        'Maintain existing systems and implement application improvements based on operational requirements.',
      ],
    },
  },
  {
    title: 'System Administrator',
    company: 'PT Bangun Abadi Teknologi Indonesia',
    start: '2018-11',
    end: '2022-04',
    bullets: {
      dev: [
        'Monitored production systems and cloud infrastructure.',
        'Handled issues related to servers, DNS, mail servers, virtualization, and network troubleshooting.',
        'Maintained physical servers in data centers (scheduled and emergency maintenance).',
        'Optimized infrastructure and resolved system issues, reducing downtime by approximately 20–30%.',
      ],
      devops: [
        'Administered Linux servers and managed virtual machines across private cloud and virtualized environments using Microsoft Hyper-V.',
        'Handled infrastructure issues involving DNS, mail servers, virtualization, and network troubleshooting.',
        'Configured and maintained web servers (NGINX, Apache), reverse proxies, SSL certificates, and firewall rules.',
        'Managed SSH-based server access and performed routine server administration and troubleshooting.',
        'Monitored infrastructure performance using PRTG and Observium.',
        'Supported scheduled and emergency data-center maintenance, primarily focusing on virtualized infrastructure and server operations.',
        'Troubleshot infrastructure and system performance issues, reducing downtime by approximately 20–30%.',
      ],
    },
  },
];

// Order matters: roles-limited projects listed first show first for that role.
// shots: files in public/projects/<slug>/, shown in this order.
export const projects = [
  {
    slug: 'docker-cicd',
    roles: ['devops'],
    name: 'Docker Image Build & CI/CD Automation',
    short: 'Docker CI/CD Automation',
    tech: ['Docker', 'Docker Compose', 'Bitbucket Pipelines', 'Self-Hosted Container Registry'],
    bullets: [
      'Implemented a Bitbucket Pipelines workflow to automate Docker image building and publishing.',
      'Configured container image storage using a self-hosted Docker registry.',
      'Worked with Docker Compose to configure application containers, basic networking, and persistent volumes.',
    ],
    shots: [],
  },
  {
    slug: 'soundfresh',
    name: 'Music Aggregator and Publishing Platform',
    short: 'Soundfresh CMS',
    url: 'https://cms.soundfresh.id',
    tech: ['Laravel', 'MySQL', 'Alpine.js'],
    bullets: {
      dev: [
        'System for managing music release submissions and publishing workflows.',
        'Processed streaming data and revenue reports, reducing manual work and human error by 40–60%.',
        'Developed analytics dashboard to help artists monitor release performance.',
      ],
      devops: [
        'Maintained a production web application supporting music release submissions and publishing workflows.',
        'Developed automated streaming data and revenue processing, reducing manual work and human error by 40–60%.',
        'Maintained application functionality and supported server and hosting operations.',
      ],
    },
    shots: [
      { src: '/projects/soundfresh/1.webp', alt: 'Soundfresh CMS login page' },
      { src: '/projects/soundfresh/2.webp', alt: 'Artist overview dashboard with total revenue, top streamed songs and monthly stream graph' },
      { src: '/projects/soundfresh/3.webp', alt: 'My Transactions page listing quarterly royalty payouts and their transfer status' },
    ],
  },
  {
    slug: 'siakad',
    name: 'Academic Information System (SIAKAD) PKU Majelis Ulama Indonesia Jakarta',
    short: 'SIAKAD MUI Jakarta',
    url: 'https://siakad.muijakarta.or.id',
    tech: ['Laravel', 'MySQL', 'React.js'],
    bullets: {
      dev: [
        'Developed a web-based academic information system for managing scheduling, attendance, grading, and student transcripts.',
        'Automated grading calculation and recapitulation, increasing academic activity efficiency by up to ±30–40%.',
        'Student enrollment portal (PMB) integrated into the payment gateway.',
      ],
      devops: [
        'Developed and maintained an academic information system covering scheduling, attendance, grading, and student transcripts.',
        'Integrated student enrollment processes with a payment gateway.',
      ],
    },
    shots: [
      { src: '/projects/siakad/1.webp', alt: 'SIAKAD PKU MUI Jakarta login page' },
      { src: '/projects/siakad/2.webp', alt: 'Admin dashboard with student and lecturer attendance charts' },
    ],
  },
  {
    slug: 'internal',
    name: 'Internal Company System',
    short: 'Internal Company System',
    tech: ['Laravel', 'Node.js', 'MySQL', 'PostgreSQL', 'React.js', 'Vue.js'],
    bullets: {
      dev: [
        'Developed additional modules and features for an existing billing system built on WHMCS.',
        'Integrated the billing system with SAP Business One accounting system and Klikpajak tax system.',
        'Product pricing and COGS management system.',
        'Company assets rental management system.',
      ],
      devops: [
        'Developed and maintained internal business applications and additional modules for an existing WHMCS billing system.',
        'Integrated business applications with SAP Business One and Klikpajak.',
        'Developed internal systems for product pricing, cost management, and company asset rental management.',
      ],
    },
    shots: [],
  },
];

export const skills = {
  dev: [
    { group: 'Frontend Development', items: ['JavaScript/TypeScript', 'React.js', 'Vue.js', 'Alpine.js'] },
    { group: 'Backend Development', items: ['PHP (Laravel) — primary', 'Node.js (Express) — working knowledge', 'Java (Spring Boot) — working knowledge'] },
    { group: 'Database & API', items: ['MySQL', 'PostgreSQL', 'REST API Design & Integration', 'System Integration'] },
    { group: 'Development Skills', items: ['MVC', 'Layered Architecture', 'Authentication & Authorization', 'Workflow Automation', 'Web Application Development'] },
    { group: 'Infrastructure & Deployment', items: ['Linux Server Administration', 'Docker', 'Jenkins / CI/CD', 'Web Hosting (cPanel, Plesk)', 'DNS & Mail Server Management', 'Firewall Configuration', 'WHMCS'] },
    { group: 'Version Control', items: ['Git', 'GitHub', 'Bitbucket'] },
  ],
  devops: [
    { group: 'Infrastructure & Cloud Operations', items: ['Linux Server Administration', 'OpenStack-based private cloud', 'Virtualization & Virtual Machine Management', 'Microsoft Hyper-V', 'Virtuozzo Hybrid Infrastructure (OpenStack-based)', 'Network Configuration & Troubleshooting', 'Firewall Configuration', 'Reverse Proxy & SSL Termination', 'DNS & Mail Server Management', 'SSH & Remote Server Administration', 'Web Hosting Management (cPanel, Plesk)'] },
    { group: 'DevOps & Containerization', items: ['Docker', 'Docker Compose', 'Kubernetes', 'Jenkins', 'Container Image Building & Management', 'Self-Hosted Container Registry', 'Bitbucket Pipelines', 'CI/CD Automation', 'Application Deployment & Production Support'] },
    { group: 'Monitoring & Observability', items: ['PRTG Network Monitor', 'Observium', 'Grafana', 'Loki'] },
    { group: 'Programming & Scripting', items: ['PHP (Laravel)', 'JavaScript / TypeScript', 'Node.js (Express)', 'Java (Spring Boot)', 'Bash'] },
    { group: 'Database & Integration', items: ['MySQL', 'PostgreSQL', 'REST API Design & Integration', 'System Integration'] },
    { group: 'Version Control', items: ['Git', 'Bitbucket', 'GitHub'] },
  ],
};

export const education = {
  degree: 'Bachelor of Applied Science in Multimedia and Network Engineering',
  local: 'D4 Teknik Multimedia dan Jaringan',
  school: 'Politeknik Negeri Jakarta',
  logo: '/edu/pnj.webp',
  period: 'August 2015 – September 2019',
  gpa: '3.72 / 4.00',
};

export const languages = [
  { name: 'Indonesian', level: 'Native, proficient in formal and informal language, spoken or written.' },
  { name: 'English', level: 'Intermediate working proficiency.' },
];

// Resolve a { dev, devops } value for one role; shared values pass through.
export const pick = (value, role) => (Array.isArray(value) || typeof value !== 'object' ? value : value[role]);

export const projectsFor = (role) => projects.filter((p) => !p.roles || p.roles.includes(role));
