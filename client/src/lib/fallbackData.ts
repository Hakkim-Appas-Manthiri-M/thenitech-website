import type {
  FaqItem,
  ProjectItem,
  ServiceItem,
  SiteContentData,
  TestimonialItem,
} from '@/types';

export const fallbackServices: ServiceItem[] = [
  {
    title: 'Website Design & Development',
    slug: 'website-design-development',
    tagline: 'High-conversion corporate, business, and custom web platforms.',
    description:
      'Modern, responsive websites and custom web applications engineered for speed, accessibility, and clear brand authority.',
    overview:
      'We design and engineer business websites, corporate portals, e-commerce storefronts, and custom web applications built on modern frameworks such as Next.js and React. Every site is structured for search visibility, clean performance, and straightforward content updates.',
    features: [
      'Corporate & business websites',
      'E-commerce storefronts & checkout flows',
      'Custom web application portals',
      'Responsive cross-device architecture',
      'Technical SEO & Core Web Vitals optimization',
    ],
    deliverables: [
      'Responsive UI & Design System',
      'Production Next.js / React Codebase',
      'CMS / Admin Content Controls',
      'SEO Metadata & Sitemap Setup',
    ],
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Node.js'],
    icon: 'Globe',
    order: 1,
    active: true,
  },
  {
    title: 'Software Development',
    slug: 'software-development',
    tagline: 'Tailored business software, SaaS products, and resilient APIs.',
    description:
      'Custom management systems, SaaS platforms, and enterprise applications engineered around your exact operational workflows.',
    overview:
      'Off-the-shelf software rarely fits growing operational workflows. We architect and build custom business software, internal management systems, multi-tenant SaaS applications, and well-documented REST APIs designed for long-term maintainability.',
    features: [
      'Custom business & operations software',
      'Internal management & workflow systems',
      'Multi-tenant SaaS product engineering',
      'Enterprise application modernization',
      'Secure REST API & third-party integrations',
    ],
    deliverables: [
      'System Architecture Specification',
      'Full-Stack TypeScript Application',
      'Database Schema & API Documentation',
      'Automated Validation & Role Permissions',
    ],
    technologies: ['TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'PostgreSQL'],
    icon: 'Code2',
    order: 2,
    active: true,
  },
  {
    title: 'Mobile Application Development',
    slug: 'mobile-application-development',
    tagline: 'Seamless Android, iOS, and cross-platform mobile experiences.',
    description:
      'Intuitive native and cross-platform mobile applications connected cleanly to your backend systems and cloud services.',
    overview:
      'We build mobile applications for Android and iOS using modern cross-platform architectures and clean API integrations, ensuring consistent performance, offline resilience, and thoughtful mobile UX.',
    features: [
      'Android & iOS application development',
      'Cross-platform unified codebases',
      'Real-time API & backend synchronization',
      'Push notifications & authentication flows',
      'App store readiness & release support',
    ],
    deliverables: [
      'Interactive Mobile Prototype',
      'iOS & Android Build Packages',
      'Backend API Integration Layer',
      'Release & Deployment Checklist',
    ],
    technologies: ['React Native', 'TypeScript', 'Node.js', 'REST APIs', 'MongoDB'],
    icon: 'Smartphone',
    order: 3,
    active: true,
  },
  {
    title: 'UI/UX Design',
    slug: 'ui-ux-design',
    tagline: 'Research-led interfaces built for clarity, trust, and engagement.',
    description:
      'User research, wireframing, interactive prototypes, and cohesive design systems for web and mobile products.',
    overview:
      'Great engineering depends on clear product design. We map user journeys, craft low- and high-fidelity wireframes, build interactive prototypes, and establish scalable design systems that make complex software effortless to use.',
    features: [
      'User journey & workflow discovery',
      'Wireframes & clickable prototypes',
      'Web & mobile interface design',
      'Reusable component design systems',
      'Accessibility & contrast verification',
    ],
    deliverables: [
      'User Flow & Information Architecture',
      'Interactive Prototypes',
      'Component & Typography Style Guide',
      'Developer-Ready Design Handoff',
    ],
    technologies: ['Design Systems', 'Prototyping', 'Accessibility WCAG', 'Tailwind CSS'],
    icon: 'Layers',
    order: 4,
    active: true,
  },
  {
    title: 'AI & Automation Solutions',
    slug: 'ai-automation-solutions',
    tagline: 'Practical AI integrations and intelligent workflow automation.',
    description:
      'AI-assisted applications, intelligent customer assistants, and automated business processes tailored to real use cases.',
    overview:
      'We help organizations adopt AI practically and safely—integrating LLM APIs, building context-aware support assistants, automating repetitive back-office tasks, and connecting intelligent pipelines into existing software.',
    features: [
      'AI-powered web & business applications',
      'Context-aware intelligent chatbots',
      'Business process & document automation',
      'Secure AI API & webhook integrations',
      'Human-in-the-loop review workflows',
    ],
    deliverables: [
      'AI Feasibility & Workflow Map',
      'Prompt & Guardrail Integration',
      'Automated Pipeline / Assistant UI',
      'Monitoring & Cost-Control Config',
    ],
    technologies: ['Python', 'Node.js', 'TypeScript', 'LLM APIs', 'REST Webhooks'],
    icon: 'Bot',
    order: 5,
    active: true,
  },
  {
    title: 'Cloud & DevOps Solutions',
    slug: 'cloud-devops-solutions',
    tagline: 'Reliable cloud deployments, CI/CD pipelines, and observability.',
    description:
      'Structured cloud deployment, hosting architecture, automated CI/CD pipelines, and proactive application monitoring.',
    overview:
      'We set up reliable cloud environments and deployment pipelines so your applications stay fast, secure, and recoverable as usage grows—covering containerization, automated builds, environment isolation, and health monitoring.',
    features: [
      'Cloud hosting & deployment architecture',
      'Docker containerization & environment parity',
      'Automated CI/CD build & release pipelines',
      'Application uptime & error monitoring',
      'Security headers, TLS & backup practices',
    ],
    deliverables: [
      'Infrastructure & Deployment Blueprint',
      'Docker / CI Pipeline Configuration',
      'Environment & Secret Management Guide',
      'Health Checks & Alerting Setup',
    ],
    technologies: ['AWS', 'Docker', 'GitHub Actions', 'Vercel', 'Render'],
    icon: 'Cloud',
    order: 6,
    active: true,
  },
  {
    title: 'IT Consultancy',
    slug: 'it-consultancy',
    tagline: 'Clear technical strategy, architecture planning, and digital roadmaps.',
    description:
      'Technology planning, software architecture consulting, digital transformation guidance, and practical IT strategy.',
    overview:
      'Making the right technology decisions early prevents costly rewrites later. We partner with founders and operations leaders to evaluate architectures, select maintainable stacks, plan phased digital transformation, and scope projects realistically.',
    features: [
      'Technology stack evaluation & selection',
      'Software architecture & system audits',
      'Digital transformation roadmapping',
      'Build-vs-buy technical assessments',
      'Project scoping & milestone planning',
    ],
    deliverables: [
      'Technical Discovery Report',
      'Recommended Architecture Diagram',
      'Phased Implementation Roadmap',
      'Risk & Cost Consideration Summary',
    ],
    technologies: ['System Architecture', 'Cloud Strategy', 'API Design', 'Security Audits'],
    icon: 'Compass',
    order: 7,
    active: true,
  },
  {
    title: 'Technical Support & Maintenance',
    slug: 'technical-support-maintenance',
    tagline: 'Ongoing updates, troubleshooting, and dependable technical care.',
    description:
      'Proactive website and application maintenance, dependency updates, troubleshooting, and responsive technical assistance.',
    overview:
      'Digital products require ongoing care after launch. We provide structured maintenance agreements covering security patches, framework updates, bug resolution, performance checks, and dependable technical support.',
    features: [
      'Scheduled application & dependency updates',
      'Website content & feature enhancements',
      'Issue diagnosis & bug resolution',
      'Performance & security posture checks',
      'Dedicated technical support channels',
    ],
    deliverables: [
      'Monthly Maintenance & Update Log',
      'Issue Triage & Resolution Workflow',
      'Backup & Recovery Verification',
      'Performance Health Summary',
    ],
    technologies: ['Monitoring', 'Security Patching', 'Next.js', 'Node.js', 'MongoDB'],
    icon: 'LifeBuoy',
    order: 8,
    active: true,
  },
];

export const fallbackProjects: ProjectItem[] = [
  {
    title: 'Enterprise Operations Command Portal',
    slug: 'enterprise-operations-command-portal',
    category: 'Software Development — Sample Demo',
    description:
      'Sample architectural demonstration of a unified operations dashboard for multi-branch workflow tracking, approvals, and reporting.',
    challenge:
      'Organizations operating across distributed teams often struggle with fragmented spreadsheets, delayed status visibility, and inconsistent approval records.',
    solution:
      'This reference architecture demonstrates a role-based TypeScript web portal backed by a centralized REST API, real-time status filters, audit trails, and clean tabular exports.',
    features: [
      'Role-based access control and audit logs',
      'Interactive workflow pipeline & status board',
      'Filterable operational reports',
      'Responsive desktop and tablet layouts',
    ],
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Express.js', 'MongoDB'],
    thumbnail: '/images/project-ops-portal.jpg',
    gallery: ['/images/project-ops-portal.jpg', '/images/about-workspace.jpg'],
    results: [],
    isSample: true,
    featured: true,
    published: true,
    order: 1,
  },
  {
    title: 'OmniCommerce Storefront & Inventory Engine',
    slug: 'omnicommerce-storefront-inventory-engine',
    category: 'Web & E-Commerce — Sample Demo',
    description:
      'Sample showcase of a modern headless e-commerce platform with fast catalog filtering, cart persistence, and inventory management.',
    challenge:
      'Growing retail businesses need storefronts that remain fast under rich product catalogs while keeping inventory and order states synchronized.',
    solution:
      'Demonstrates an App Router storefront paired with structured product schemas, server-validated checkout flows, and an administrative catalog dashboard.',
    features: [
      'Instant multi-attribute catalog filtering',
      'Responsive product detail galleries',
      'Validated order & inquiry submission',
      'Admin inventory & category controls',
    ],
    technologies: ['Next.js', 'React', 'Node.js', 'MongoDB', 'Tailwind CSS'],
    thumbnail: '/images/project-commerce.svg',
    gallery: ['/images/project-commerce.svg', '/images/hero-architecture.jpg'],
    results: [],
    isSample: true,
    featured: true,
    published: true,
    order: 2,
  },
  {
    title: 'PulseAssist AI Workflow & Support Hub',
    slug: 'pulseassist-ai-workflow-hub',
    category: 'AI & Automation — Sample Demo',
    description:
      'Sample concept illustrating how AI-assisted triage and automated knowledge routing streamline internal service desks.',
    challenge:
      'Support and operations teams spend significant time categorizing repetitive inquiries and searching scattered documentation.',
    solution:
      'Showcases a structured intake assistant that classifies requests, drafts suggested responses for human review, and routes tickets to the appropriate team.',
    features: [
      'Structured request intake & classification',
      'Human-reviewed AI response suggestions',
      'Webhook triggers for automated notifications',
      'Clear queue prioritization UI',
    ],
    technologies: ['TypeScript', 'Next.js', 'Python', 'Express.js', 'Docker'],
    thumbnail: '/images/project-ai-hub.jpg',
    gallery: ['/images/project-ai-hub.jpg', '/images/about-workspace.jpg'],
    results: [],
    isSample: true,
    featured: true,
    published: true,
    order: 3,
  },
  {
    title: 'CloudPulse Infrastructure & CI/CD Console',
    slug: 'cloudpulse-infrastructure-console',
    category: 'Cloud & DevOps — Sample Demo',
    description:
      'Sample demonstration of a deployment readiness and service health console for modern containerized web applications.',
    challenge:
      'Development teams need clear visibility into environment health, build status, and database connectivity without sifting through raw logs.',
    solution:
      'Illustrates a clean observability interface integrating service health checks, environment status badges, and deployment checklists.',
    features: [
      'Service & database health-check endpoints',
      'Environment configuration validation',
      'Deployment stage timeline UI',
      'Role-gated operational controls',
    ],
    technologies: ['AWS', 'Docker', 'Node.js', 'TypeScript', 'MongoDB'],
    thumbnail: '/images/project-cloud-console.jpg',
    gallery: ['/images/project-cloud-console.jpg', '/images/hero-architecture.jpg'],
    results: [],
    isSample: true,
    featured: false,
    published: true,
    order: 4,
  },
];

export const fallbackFaqs: FaqItem[] = [
  {
    question: 'What types of websites and web applications does TheniTech build?',
    answer:
      'We design and develop corporate websites, business portals, e-commerce platforms, and custom web applications using modern frameworks such as Next.js, React, and TypeScript—focused on speed, security, and maintainability.',
    category: 'Website Development',
    order: 1,
    active: true,
  },
  {
    question: 'Can you build custom software tailored to our internal business workflows?',
    answer:
      'Yes. We develop tailored business management systems, SaaS products, and API integrations designed around your exact operational requirements rather than forcing your team into rigid templates.',
    category: 'Software Development',
    order: 2,
    active: true,
  },
  {
    question: 'Do you develop mobile applications for both Android and iOS?',
    answer:
      'Yes. We build cross-platform and platform-aligned mobile applications for Android and iOS, complete with secure backend API integration and clean mobile user interfaces.',
    category: 'Mobile App Development',
    order: 3,
    active: true,
  },
  {
    question: 'How are project timelines typically structured?',
    answer:
      'Timelines depend on scope and complexity. After an initial discovery consultation, we break the engagement into clear stages—Discover, Design, Develop, and Deploy—with transparent milestones before work begins.',
    category: 'Project Timelines',
    order: 4,
    active: true,
  },
  {
    question: 'How do you help choose the right technology stack for our project?',
    answer:
      'During IT consultation and discovery, we evaluate your performance needs, team capabilities, budget, and future growth plans to recommend a maintainable, proven stack—without unnecessary complexity.',
    category: 'Technology Selection',
    order: 5,
    active: true,
  },
  {
    question: 'Do you provide ongoing maintenance and technical support after launch?',
    answer:
      'Yes. We offer structured maintenance and technical support plans covering software updates, troubleshooting, security checks, and incremental feature improvements as agreed with each client.',
    category: 'Maintenance',
    order: 6,
    active: true,
  },
  {
    question: 'How can we start a project consultation with TheniTech?',
    answer:
      'You can submit your project details through our Contact or Get Started page. We review every inquiry carefully and schedule a focused consultation to understand your goals and propose a practical path forward.',
    category: 'Consultation',
    order: 7,
    active: true,
  },
];

export const fallbackTestimonials: TestimonialItem[] = [
  {
    clientName: 'Sample Placeholder — Operations Lead',
    designation: 'Sample Designation (Placeholder)',
    company: 'Sample Organization (Demo Entry)',
    review:
      'Placeholder testimonial slot: Replace this development placeholder via the Admin Dashboard once an approved client testimonial is available.',
    approved: true,
    isSample: true,
    order: 1,
  },
  {
    clientName: 'Sample Placeholder — Product Director',
    designation: 'Sample Designation (Placeholder)',
    company: 'Sample Enterprise (Demo Entry)',
    review:
      'Placeholder testimonial slot: Genuine customer feedback will be published here after explicit client review and approval in the admin panel.',
    approved: true,
    isSample: true,
    order: 2,
  },
  {
    clientName: 'Sample Placeholder — Managing Partner',
    designation: 'Sample Designation (Placeholder)',
    company: 'Sample Consultancy (Demo Entry)',
    review:
      'Placeholder testimonial slot: Designed to showcase verified partner experiences without fabricating client names or ratings.',
    approved: true,
    isSample: true,
    order: 3,
  },
];

export const fallbackSiteContent: SiteContentData = {
  heroBadge: 'IT SERVICES & DIGITAL CONSULTANCY',
  heroHeading: 'We Transform Ideas Into Powerful Digital Solutions.',
  heroDescription:
    "From innovative software development to intelligent IT solutions, we help businesses move forward with technology built for what's next.",
  aboutHeading: 'Technology With Purpose. Innovation Without Limits.',
  aboutDescription:
    'TheniTech is a technology-focused IT services and consultancy business helping organizations solve complex operational challenges through thoughtfully engineered software, scalable digital platforms, and human-centered design.',
  ctaHeading: "Let's Build Something Extraordinary.",
  ctaDescription:
    "Have an idea, a business challenge, or a digital project in mind? Let's explore what's possible together.",
  contactEmail:
    process.env.NEXT_PUBLIC_COMPANY_EMAIL || 'hello@thenitech.example.com',
  contactPhone:
    process.env.NEXT_PUBLIC_COMPANY_PHONE || '+1 (000) 000-0000',
  contactAddress:
    process.env.NEXT_PUBLIC_COMPANY_ADDRESS ||
    'Tech Innovation Hub — Address Configurable in Admin',
  socialLinks: {
    linkedin: 'https://linkedin.com',
    github: 'https://github.com',
    x: 'https://x.com',
    instagram: 'https://instagram.com',
  },
};
