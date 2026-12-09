// Central content for the site, in English and Spanish.
// Keep the two objects structurally identical — same keys, same array lengths —
// so the language toggle can swap between them safely.
//
// This file is also the natural place to adapt copy per job application
// (your future job-hunt pipeline can generate variants of this object).

export type Lang = "en" | "es";

export interface CompetencyItem {
  title: string;
  description: string;
}

export interface ExperienceRole {
  title: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
}

export interface ToolCategory {
  category: string;
  tools: string[];
}

export interface EducationItem {
  title: string;
  subtitle: string;
  institution?: string; // omitted for entries that have no institution line
  year: string;
}

export interface LanguageEntry {
  language: string;
  level: string;
}

export interface AvailabilityItem {
  // Icons are resolved from this key in Availability.tsx, not by array index —
  // unlike competencies/education, so reordering or translating cannot misalign them.
  key: "relocation" | "workModes" | "license";
  label: string;
  value: string;
}

export interface SkillsBlock {
  heading: string;
  subtitle: string;
  items: string[];
}

export interface SiteContent {
  // Drives the document title and description tags; see lib/documentMeta.ts.
  meta: {
    title: string;
    description: string;
  };
  hero: {
    greeting: string;
    role: string;
    summary: string;
    location: string;
  };
  competencies: {
    heading: string;
    subtitle: string;
    items: CompetencyItem[]; // order must match the icon array in Competencies.tsx
  };
  skills: SkillsBlock;
  experience: {
    heading: string;
    subtitle: string;
    roles: ExperienceRole[];
  };
  tools: {
    heading: string;
    subtitle: string;
    categories: ToolCategory[];
  };
  education: {
    heading: string;
    items: EducationItem[]; // order must match the icon array in Education.tsx
    languagesHeading: string;
    languages: LanguageEntry[];
  };
  availability: {
    heading: string;
    items: AvailabilityItem[];
  };
  // The general cover letter page (pages/CoverLetter.tsx, route /cover-letter).
  // No company or job is named: it is the base letter handed to any employer.
  // Kept as structured fields so the JobHunt importer can reuse it later.
  // Never put the phone number here: the site and this repo are public.
  coverLetter: {
    linkLabel: string; // the Hero link that opens the letter
    backLabel: string; // the letter's link back to the resume
    heading: string;
    salutation: string;
    intro: string;
    rolesLead: string;
    roles: string[];
    body: string[];
    closing: string;
  };
  contact: {
    heading: string;
    subtitle: string;
    locationLabel: string;
    rights: string;
    // Same value in every language. Rendered by Hero.tsx and Contact.tsx, and
    // read by the JobHunt pipeline importer as the only source of contact data.
    email: string;
    // The source repository. Reached only from Contact's GitHub icon.
    github: string;
    // The live site (index.html's og:url). The link to give readers: the print
    // header shows it, and the JobHunt importer maps it to portfolio_url.
    siteUrl: string;
  };
}

export const content: Record<Lang, SiteContent> = {
  en: {
    meta: {
      title: "Christian Rodriguez | IT Project Coordinator",
      description:
        "Christian Rodriguez — IT Project Coordinator and Software Delivery Specialist with more than 10 years of experience in banking, public sector, and automotive industries.",
    },
    hero: {
      greeting: "Hello, I'm",
      role: "Project Coordinator & PMO Specialist",
      summary:
        "More than 10 years coordinating software delivery across banking, public sector, and automotive — from PMO portfolio tracking and executive reporting to stakeholder alignment and delivery governance. Detail-driven, compliance-minded, and comfortable in both agile and traditional methodologies.",
      location: "Valparaíso, Chile",
    },
    competencies: {
      heading: "Core Competencies",
      subtitle:
        "A proven track record of delivering results through structured project management and stakeholder collaboration",
      items: [
        {
          title: "Project Coordination",
          description:
            "End-to-end ownership of scope, schedule, risk, and cross-project dependencies across complex portfolios",
        },
        {
          title: "PMO Reporting",
          description:
            "Clear, consistent reporting — milestone tracking, KPIs, and executive-level visibility into delivery status",
        },
        {
          title: "Stakeholder Management",
          description:
            "Trusted liaison between clients, leadership, and cross-functional teams, keeping expectations aligned throughout delivery",
        },
        {
          title: "Project Management Methodologies",
          description:
            "Fluent across hybrid delivery models, adapting Agile and Waterfall practices to fit each project and its stakeholders",
        },
        {
          title: "Documentation & Governance",
          description:
            "Rigorous project documentation and governance, following PM best practices, that keep delivery auditable, compliant, and transparent",
        },
        {
          title: "Process Improvement",
          description:
            "Continuous improvement that leverages core Lean principles and task automation to raise delivery quality, consistency, and efficiency",
        },
      ],
    },
    skills: {
      heading: "Personal Skills",
      subtitle: "Complementary strengths that translate across teams, industries, and roles",
      items: [
        "Analytical Thinking",
        "Problem Solving",
        "Attention to Detail",
        "Strong Multitasking & Prioritization Skills",
        "Teamwork and Collaboration",
        "Excellent Interpersonal Skills",
        "Highly Versatile and Adaptable",
        "Goal-Oriented",
      ],
    },
    experience: {
      heading: "Professional Experience",
      subtitle: "A decade of coordinating software delivery across banking, public sector, and automotive",
      roles: [
        {
          title: "Relocation to Chile",
          company: "Open to new opportunities — Project Coordination, PMO & beyond",
          location: "Valparaíso, Chile",
          period: "Nov 2025 – Present",
          highlights: [
            "Relocated from Canada to Chile and currently available for new project coordination and delivery roles",
          ],
        },
        {
          title: "Quality Control Specialist",
          company: "Toyota Boshoku Canada",
          location: "Woodstock, ON, Canada",
          period: "Aug 2022 – Nov 2025",
          highlights: [
            "Conducted scheduled compliance audits against local and international safety standards, documenting findings and tracking each issue through to closure",
            "Contributed to Lean continuous-improvement initiatives — standardized work, waste reduction, and process discipline",
            "Owned quality documentation and reporting for critical safety processes, automating recurring reports with macros and scripts — applying professional governance and issue-tracking discipline",
            "Managed corrective-action follow-up end to end — escalating non-conformities and verifying resolution through structured RAID and issue-management practices",
            "Facilitated comprehensive training and integration of new team members on internal methodologies and testing standards for inspection and regulatory compliance",
          ],
        },
        {
          title: "Project Coordinator — PMO",
          company: "Optimisa S.A.",
          location: "Santiago, Chile",
          period: "Feb 2012 – Jul 2021",
          highlights: [
            "Coordinated an average portfolio of 20+ concurrent software projects within the PMO, plus 5-10 recurring, ongoing services, maintaining single-source visibility over delivery status, risks, and cross-project dependencies",
            "Portfolio included mission-critical, customer-facing systems — including nationwide ATM and POS networks — relied on daily by the country's entire banked population",
            "Led project monitoring and control, maintaining a success rate of over 95% through periodic KPI reporting and weekly status presentations to the executive team",
            "Automated several recurring management reports through templates and automatic consolidation of data from multiple sources, using macros and scripts, significantly reducing report preparation time",
            "Served as primary liaison between clients and internal delivery teams, translating business needs into clear scope and managing expectations across the delivery cycle",
            "Maintained RAID logs and delivery documentation, standardizing status tracking and issue escalation across the PMO",
            "Provided project management support on critical projects, reducing the risk of deviation from strategic guidelines by partnering with project leaders on planning, prioritization, and resource allocation to keep delivery on schedule and within budget",
          ],
        },
        {
          title: "Junior Project Manager",
          company: "Chilean Health Ministry — IT Department",
          location: "Santiago, Chile",
          period: "Apr 2011 – Dec 2011",
          highlights: [
            "Coordinated delivery of software projects across multiple government health entities, aligning timelines and deliverables among distributed teams",
            "Managed communication across interdisciplinary public-sector stakeholders, keeping all parties aligned on scope, status, and dependencies",
            "Improved planning, tracking, and documentation practices to strengthen delivery reliability and reporting transparency",
          ],
        },
        {
          title: "Project Manager Assistant — Vendor selection, Banking",
          company: "TInet Informatics Solutions",
          location: "Santiago, Chile",
          period: "Sep 2010 – Mar 2011",
          highlights: [
            "Supported recurring vendor selection process for major banking institution custom software development needs",
            "Reviewed incoming bids against each tender's mandatory admission requirements and weighted evaluation criteria, flagging non-compliant submissions ahead of evaluation",
            "Consolidated review findings into structured summaries and issue logs that the evaluation panels used to support their award decisions",
            "Maintained the documentation trail across all tenders, with versioned records and traceable findings so each award could withstand challenges from unsuccessful bidders",
          ],
        },
      ],
    },
    tools: {
      heading: "Tools & Technical Skills",
      subtitle: "Proficient in industry-standard project delivery tools and methodologies, and in the scripting and automation tools that support them",
      categories: [
        {
          category: "PM & Collaboration",
          tools: ["Jira", "Confluence", "Trello", "Slack", "MS Teams", "MS Project"],
        },
        {
          category: "Modeling & Documentation",
          tools: ["Visio", "UML", "Mermaid", "PlantUML"],
        },
        {
          category: "Delivery Practices",
          tools: ["Agile/Scrum", "Waterfall/Iterative/Incremental", "Lean", "Milestone Tracking", "RAID Logs", "KPI Reporting"],
        },
        {
          category: "Business & Productivity",
          tools: ["ERP / SAP", "MS Excel", "MS Word", "MS PowerPoint"],
        },
        {
          category: "Scripting & Automation",
          tools: ["Python", "PowerShell", "Node.js / TypeScript", "Task Scheduling"],
        },
      ],
    },
    education: {
      heading: "Education & Training",
      items: [
        {
          title: "Bachelor's Degree in Computer Science Engineering",
          subtitle: "Software Engineering",
          institution: "Pontificia Universidad Católica de Valparaíso (Chile)",
          year: "2010",
        },
        {
          title: "IT Project Management",
          subtitle: "Certificate",
          institution: "Universidad Técnica Federico Santa María (Chile)",
          year: "2018",
        },
        {
          title: "Scrum & Agile Methodologies Workshop",
          subtitle: "Certificate",
          institution: "Optimisa S.A.",
          year: "2019",
        },
        {
          title: "Agentic AI & Local LLMs",
          subtitle: "Self-Directed Study",
          year: "2025 – Present",
        },
      ],
      languagesHeading: "Languages",
      languages: [
        { language: "Spanish", level: "Native" },
        { language: "English", level: "Professional working proficiency\nIELTS 2021" },
      ],
    },
    availability: {
      heading: "Availability & Logistics",
      items: [
        {
          key: "relocation",
          label: "Relocation",
          value: "Open to relocating within Chile and abroad",
        },
        {
          key: "workModes",
          label: "Work Modes",
          value: "On-site, hybrid, or fully remote",
        },
        {
          key: "license",
          label: "Driver's License",
          value: "Class B (Chile)\nClass G (Canada)",
        },
      ],
    },
    coverLetter: {
      linkLabel: "Read my cover letter",
      backLabel: "Back to resume",
      heading: "Cover Letter",
      salutation: "Dear Hiring Team,",
      intro:
        "I'm a project coordinator with more than 10 years of experience coordinating software delivery across banking, the public sector, and the automotive industry. For nearly a decade at Optimisa S.A., I coordinated a PMO portfolio of 20+ concurrent projects, including nationwide ATM and POS networks that the country's entire banked population relies on every day.",
      rolesLead: "That experience fits several roles where I can contribute from day one:",
      roles: [
        "PMO / Project Coordinator — portfolio tracking, KPI reporting, and delivery governance",
        "IT Project Lead / Delivery — scope, schedule, risk, and stakeholder alignment from start to finish",
        "Functional / Business Analyst — translating business needs into clear scope between clients and delivery teams",
        "Quality & Compliance — audits, corrective-action follow-up, and process improvement",
      ],
      body: [
        "From 2022 to 2025 I worked as a Quality Control Specialist at Toyota Boshoku Canada, running compliance audits, following corrective actions through to closure, and contributing to Lean continuous improvement. I'm bringing that audit and process discipline back to project and PMO work, where it makes delivery more predictable and easier to audit.",
        "I'm back in Chile in 2026 after a planned sabbatical year in Canada, during which I also kept building skills in agentic AI, local LLMs, and automation. I'm based in Valparaíso, available immediately, and open to on-site, hybrid, or fully remote work, as well as relocating within Chile or abroad.",
        "I'd welcome the chance to talk about how I can help your team. You can reach me at the email above, and my full resume is on this site.",
      ],
      closing: "Kind regards,",
    },
    contact: {
      heading: "Let's Connect",
      subtitle:
        "Open to new opportunities across any field — my coordination, delivery, and interpersonal skills are built to transfer well beyond IT and project management",
      locationLabel: "Valparaíso, Chile",
      rights: "All rights reserved.",
      email: "christian.rodriguez.cierpe@gmail.com",
      github: "https://github.com/christianrodriguezcierpe-design/MyWebResume/tree/main",
      siteUrl: "https://christianrodriguezcierpe-design.github.io/MyWebResume/",
    },
  },

  es: {
    meta: {
      title: "Christian Rodriguez | Coordinador de Proyectos TI",
      description:
        "Christian Rodriguez — Coordinador de Proyectos TI y Especialista en Entrega de Software con más de 10 años de experiencia en banca, sector público e industria automotriz.",
    },
    hero: {
      greeting: "Hola, soy",
      role: "Coordinador de Proyectos y Especialista PMO",
      summary:
        "Más de 10 años coordinando la entrega de software en banca, sector público y automotriz — desde el seguimiento de portafolios y los reportes ejecutivos en la PMO hasta la alineación de interesados y la gobernanza de entregas. Orientado al detalle, con foco en el cumplimiento y cómodo tanto en metodologías ágiles como tradicionales.",
      location: "Valparaíso, Chile",
    },
    competencies: {
      heading: "Competencias Clave",
      subtitle:
        "Un historial comprobado de resultados a través de la gestión estructurada de proyectos y la colaboración con los interesados",
      items: [
        {
          title: "Coordinación de Proyectos",
          description:
            "Responsabilidad integral sobre alcance, cronograma, riesgos y dependencias entre proyectos en portafolios complejos",
        },
        {
          title: "Reportes PMO",
          description:
            "Reportes claros y consistentes — seguimiento de hitos, KPIs y visibilidad ejecutiva del estado de entrega",
        },
        {
          title: "Gestión de Interesados",
          description:
            "Enlace de confianza entre clientes, liderazgo y equipos multifuncionales, manteniendo las expectativas alineadas durante toda la entrega",
        },
        {
          title: "Metodologías de Gestión de Proyectos",
          description:
            "Manejo fluido de modelos de entrega híbridos, adaptando prácticas Ágiles y Tradicionales a cada proyecto y sus interesados",
        },
        {
          title: "Documentación y Gobernanza",
          description:
            "Documentación y gobernanza de proyectos rigurosa, siguiendo buenas prácticas de gestión de proyectos, que mantiene la entrega auditable, conforme y transparente",
        },
        {
          title: "Mejora de Procesos",
          description: "Mejora continua con enfoque Lean y automatización de tareas que eleva la calidad, consistencia y eficiencia de la entrega",
        },
      ],
    },
    skills: {
      heading: "Habilidades Personales",
      subtitle: "Fortalezas complementarias que se traducen en distintos equipos, industrias y roles",
      items: [
        "Pensamiento Analítico",
        "Resolución de Problemas",
        "Atención al Detalle",
        "Fuerte Capacidad de Multitarea y Priorización",
        "Trabajo en Equipo y Colaboración",
        "Excelentes Habilidades Interpersonales",
        "Alta Versatilidad y Adaptabilidad",
        "Orientación a Objetivos",
      ],
    },
    experience: {
      heading: "Experiencia Profesional",
      subtitle: "Una década coordinando la entrega de software en banca, sector público y automotriz",
      roles: [
        {
          title: "Reubicación a Chile",
          company: "Disponible para nuevas oportunidades — Coordinación de Proyectos, PMO y más",
          location: "Valparaíso, Chile",
          period: "Nov 2025 – Presente",
          highlights: [
            "Me reubiqué desde Canadá a Chile y actualmente estoy disponible para nuevos roles de coordinación y entrega de proyectos",
          ],
        },
        {
          title: "Especialista en Control de Calidad",
          company: "Toyota Boshoku Canada",
          location: "Woodstock, ON, Canadá",
          period: "Ago 2022 – Nov 2025",
          highlights: [
            "Realicé auditorías de cumplimiento programadas frente a estándares de seguridad locales e internacionales, documentando hallazgos y dando seguimiento a cada incidencia hasta su cierre",
            "Contribuí a iniciativas de mejora continua Lean — trabajo estandarizado, reducción de desperdicios y disciplina de procesos",
            "Responsable de la documentación y los reportes de calidad de procesos críticos de seguridad, automatizando reportes recurrentes con macros y scripts — aplicando disciplina profesional de gobernanza y seguimiento de incidencias",
            "Gestioné el seguimiento de acciones correctivas de principio a fin — escalando no conformidades y verificando su resolución mediante prácticas estructuradas de gestión RAID y de incidencias",
            "Facilité la capacitación integral y la integración de nuevos miembros del equipo en las metodologías internas y los estándares de prueba para inspección y cumplimiento normativo",
          ],
        },
        {
          title: "Coordinador de Proyectos — PMO",
          company: "Optimisa S.A.",
          location: "Santiago, Chile",
          period: "Feb 2012 – Jul 2021",
          highlights: [
            "Coordiné una cartera promedio de más de 20 proyectos de software simultáneos dentro de la PMO, además de 5 a 10 servicios recurrentes y permanentes, manteniendo visibilidad centralizada del estado de entrega, riesgos y dependencias entre proyectos",
            "La cartera incluía sistemas críticos de cara al cliente final — entre ellos redes nacionales de cajeros automáticos (ATM) y puntos de venta (POS) — utilizados a diario por toda la población bancarizada del país",
            "Lideré el control y seguimiento de proyectos, manteniendo una tasa de éxito del 95%+ a través de reportes periódicos de KPIs y presentaciones semanales de estatus ante la plana ejecutiva",
            "Automaticé varios informes recurrentes para gerencia mediante plantillas y consolidación automática de datos de múltiples fuentes, con macros y scripts, reduciendo significativamente el tiempo de preparación",
            "Actué como enlace principal entre los clientes y los equipos internos de proyecto, traduciendo las necesidades del negocio en un alcance claro y gestionando expectativas durante todo el ciclo de entrega",
            "Mantuve registros RAID y documentación de entrega, estandarizando el seguimiento de estado y el escalamiento de incidencias en la PMO",
            "Brindé apoyo en gestión de proyectos críticos, reduciendo el riesgo de desviaciones respecto de los lineamientos estratégicos, colaborando con los líderes de proyecto en la planificación, priorización y asignación de recursos para cumplir los plazos y el presupuesto",
          ],
        },
        {
          title: "Jefe de Proyecto Junior",
          company: "Ministerio de Salud de Chile — Departamento de TI",
          location: "Santiago, Chile",
          period: "Abr 2011 – Dic 2011",
          highlights: [
            "Coordiné la entrega de proyectos de software en múltiples entidades gubernamentales de salud, alineando plazos y entregables entre equipos distribuidos",
            "Gestioné la comunicación entre interesados interdisciplinarios del sector público, manteniendo a todas las partes alineadas en alcance, estado y dependencias",
            "Mejoré las prácticas de planificación, seguimiento y documentación para fortalecer la confiabilidad de entrega y la transparencia en la reportería",
          ],
        },
        {
          title: "Asistente de Jefatura de Proyecto — Selección de Proveedores, Banca",
          company: "TInet Informatics Solutions",
          location: "Santiago, Chile",
          period: "Sep 2010 – Mar 2011",
          highlights: [
            "Apoyé el proceso recurrente de selección de proveedores para desarrollo de software a medida para importante institución bancaria",
            "Revisé las ofertas frente a los requisitos de admisibilidad y los criterios de evaluación ponderados de cada licitación, detectando las que no cumplían antes de la evaluación",
            "Consolidé los hallazgos de la revisión en resúmenes estructurados y registros de observaciones que las comisiones evaluadoras utilizaron como respaldo para sus decisiones de adjudicación",
            "Mantuve la trazabilidad documental de todos los procesos, con registros versionados y hallazgos verificables que permitieran sustentar cada adjudicación ante eventuales impugnaciones de los oferentes no adjudicados",
          ],
        },
      ],
    },
    tools: {
      heading: "Herramientas y Capacidades Técnicas",
      subtitle: "Dominio de herramientas y metodologías estándar de la industria para la entrega de proyectos, y de herramientas de scripting y automatización que las respaldan",
      categories: [
        {
          category: "Gestión & Colaboración",
          tools: ["Jira", "Confluence", "Trello", "Slack", "MS Teams", "MS Project"],
        },
        {
          category: "Modelado & Documentación",
          tools: ["Visio", "UML", "Mermaid", "PlantUML"],
        },
        {
          category: "Prácticas de Entrega",
          tools: ["Ágil/Scrum", "Cascada/Iterativo/Incremental", "Lean", "Seguimiento de Hitos", "Registros RAID", "Reportería de KPIs"],
        },
        {
          category: "Negocio & Soporte Operativo",
          tools: ["ERP / SAP", "MS Excel", "MS Word", "MS PowerPoint"],
        },
        {
          category: "Scripting & Automatización",
          tools: ["Python", "PowerShell", "Node.js / TypeScript", "Programación de Tareas"],
        },
      ],
    },
    education: {
      heading: "Educación y Formación",
      items: [
        {
          title: "Ingeniería de Ejecución en Informática",
          subtitle: "Ingeniería de Software",
          institution: "Pontificia Universidad Católica de Valparaíso (Chile)",
          year: "2010",
        },
        {
          title: "Gestión de Proyectos TI",
          subtitle: "Certificación",
          institution: "Universidad Técnica Federico Santa María (Chile)",
          year: "2018",
        },
        {
          title: "Taller de Metodologías Scrum y Ágiles",
          subtitle: "Certificación",
          institution: "Optimisa S.A.",
          year: "2019",
        },
        {
          title: "IA Agéntica y LLMs Locales",
          subtitle: "Autoaprendizaje",
          year: "2025 – Presente",
        },
      ],
      languagesHeading: "Idiomas",
      languages: [
        { language: "Español", level: "Nativo" },
        { language: "Inglés", level: "Competencia profesional\nIELTS 2021" },
      ],
    },
    availability: {
      heading: "Disponibilidad y Logística",
      items: [
        {
          key: "relocation",
          label: "Reubicación",
          value: "Abierto a reubicarme dentro de Chile y en el extranjero",
        },
        {
          key: "workModes",
          label: "Modalidad de Trabajo",
          value: "Presencial, híbrida o completamente remota",
        },
        {
          key: "license",
          label: "Licencia de Conducir",
          value: "Clase B (Chile)\nClase G (Canadá)",
        },
      ],
    },
    coverLetter: {
      linkLabel: "Leer mi carta de presentación",
      backLabel: "Volver al CV",
      heading: "Carta de Presentación",
      salutation: "Estimado equipo de selección:",
      intro:
        "Soy coordinador de proyectos, con más de 10 años de experiencia coordinando la entrega de software en banca, sector público e industria automotriz. Durante casi una década en Optimisa S.A. coordiné en la PMO un portafolio de más de 20 proyectos simultáneos, entre ellos las redes nacionales de cajeros automáticos y puntos de venta que usa a diario toda la población bancarizada del país.",
      rolesLead: "Esa experiencia calza con varios roles en los que puedo aportar desde el primer día:",
      roles: [
        "PMO / Coordinador de Proyectos — seguimiento de portafolio, reportes de KPIs y gobernanza de la entrega",
        "Jefe de Proyecto TI / Delivery — alcance, plazos, riesgos y alineación de interesados de principio a fin",
        "Analista Funcional / de Negocio — traducir las necesidades del negocio en un alcance claro entre clientes y equipos de desarrollo",
        "Calidad y Cumplimiento — auditorías, seguimiento de acciones correctivas y mejora de procesos",
      ],
      body: [
        "Entre 2022 y 2025 trabajé como Especialista en Control de Calidad en Toyota Boshoku Canadá, realizando auditorías de cumplimiento, dando seguimiento a acciones correctivas hasta su cierre y aportando a la mejora continua Lean. Hoy traigo esa disciplina de auditoría y de procesos de vuelta a la gestión de proyectos y a la PMO, donde hace que la entrega sea más predecible y fácil de auditar.",
        "Estoy de regreso en Chile en 2026 tras un año sabático planificado en Canadá, en el que además seguí formándome en IA agéntica, LLMs locales y automatización. Vivo en Valparaíso, estoy disponible de inmediato y abierto a trabajo presencial, híbrido o 100% remoto, y a reubicarme dentro de Chile o en el extranjero.",
        "Me encantaría conversar sobre cómo puedo aportar a su equipo. Pueden escribirme al correo indicado arriba, y mi CV completo está en este mismo sitio.",
      ],
      closing: "Saludos cordiales,",
    },
    contact: {
      heading: "Pongámonos en contacto",
      subtitle:
        "Disponible para nuevas oportunidades en cualquier área — mis habilidades de coordinación, entrega e interpersonales se traducen fácilmente más allá de TI y la gestión de proyectos",
      locationLabel: "Valparaíso, Chile",
      rights: "Todos los derechos reservados.",
      email: "christian.rodriguez.cierpe@gmail.com",
      github: "https://github.com/christianrodriguezcierpe-design/MyWebResume/tree/main",
      siteUrl: "https://christianrodriguezcierpe-design.github.io/MyWebResume/",
    },
  },
};
