(function () {
  const translations = {
    es: {
      htmlLang: 'es',
      meta: {
        title: 'Nicolás Scarselli — Senior Product Designer | UX/UI & Design Systems',
        description: 'Nicolás Scarselli — Senior Product Designer (UX/UI), Design Systems & Brand Strategist. Diseño de producto, sistemas digitales y marcas construibles.'
      },
      nav: {
        logoAria: 'Nicolás Scarselli - Inicio',
        projects: 'Proyectos',
        services: 'Servicios',
        method: 'Método',
        about: 'Sobre mí',
        experience: 'Experiencia',
        store: 'Store',
        talk: 'Hablemos',
        langAria: 'Cambiar idioma a inglés',
        langBtn: 'EN',
        themeAria: 'Cambiar tema',
        menuAriaOpen: 'Abrir menú',
        menuAriaClose: 'Cerrar menú'
      },
      hero: {
        title: 'DISEÑO DE PRODUCTO Y SISTEMAS',
        role: 'Nicolás Scarselli — Senior Product Designer (UX/UI), Design Systems & Brand Strategist.',
        lead: 'Convierto problemas complejos en productos digitales, design systems y marcas claras, coherentes y posibles de construir.',
        cta: 'Ver casos seleccionados',
        secondaryCta: 'CV / Contacto directo',
        metricsAria: 'Resultados y experiencia',
        metric1: '20+ años',
        metric2: 'DIRECTV / SKY / ACCENTURE / RED LINK',
        metric3: '8M–10M+ usuarios',
        metric4: '-35% tiempos de diseño',
        metric5: '-30% retrabajo en handoff',
        metric6: '-22% tickets UX',
        portraitAlt: 'Retrato profesional de Nicolás Scarselli',
        captionRole: 'Senior Product Designer',
        captionSkills: 'UX/UI · Design Systems · Brand'
      },
      projects: {
        heading: 'Trabajo seleccionado',
        sub: 'Producto, sistemas y marcas digitales con contexto, decisiones e impacto.',
        behanceLink: 'Ver todo en Behance ↗',
        viewFullProject: 'Ver proyecto completo ↗',
        filterAria: 'Filtrar proyectos',
        filterAll: 'Todo',
        filterProduct: 'Product & Systems',
        filterBrand: 'Brand & Web',
        metaRole: 'Rol',
        metaContext: 'Contexto / año',
        metaImpact: 'Impacto',
        caseDetails: 'Ver contexto y proceso',
        resultLabel: 'Resultado',
        directv: {
          tag: 'Producto digital · Design Systems',
          title: 'DIRECTV — Portal de Estadísticas QATAR 2022',
          role: 'Product Design · UX/UI',
          context: 'DIRECTV · iTV · 2022',
          impact: '8M–10M+ usuarios',
          summary: 'Reorganicé la consulta de estadísticas para televisión con jerarquías claras, control remoto y lectura a distancia.',
          caseLink: 'Consultar caso',
          p1: 'El portal debía funcionar en televisión mediante una interfaz 10-foot, con navegación por control remoto y lectura a distancia. La versión anterior concentraba demasiada información en listas extensas, con jerarquías poco claras y una carga cognitiva elevada para una experiencia de consulta rápida.',
          p2: 'Reorganicé la arquitectura visual y los recorridos, aplicando principios perceptivos, jerarquías más marcadas y componentes reutilizables. El sistema priorizó el reconocimiento sobre la lectura constante y contempló las restricciones de distintos decodificadores.',
          result: 'Una experiencia más clara y consistente para consultar estadísticas, con menor esfuerzo de lectura y un lenguaje visual unificado entre pantallas, estados y dispositivos.',
          zoomAria: 'Ampliar imagen de DIRECTV',
          imgAlt: 'Portal de estadísticas DIRECTV en pantalla de televisión'
        },
        procrisa: {
          tag: 'Estrategia · Identidad · Web',
          title: 'Procrisa — Presencia digital industrial',
          role: 'UX/UI · Web · WordPress',
          context: 'Industria · catálogo digital',
          impact: 'Sitio administrable y responsive',
          summary: 'Ordené una oferta industrial amplia en un catálogo digital claro y fácil de mantener.',
          p1: 'Procrisa necesitaba presentar una oferta técnica amplia de aberturas de PVC sin convertir el sitio en un catálogo difícil de entender. La presencia existente no acompañaba la calidad industrial de la empresa ni ayudaba a encontrar información relevante.',
          p2: 'Definí una arquitectura simple, ordené productos y contenidos por necesidades de consulta, prototipé la experiencia responsive en Figma y desarrollé la interfaz. La implementación en WordPress permitió conservar el criterio visual y facilitar la administración.',
          result: 'Un sitio responsive, profesional y administrable, con catálogo estructurado, contenidos editables y una presentación más clara de la capacidad técnica de la empresa.',
          zoomAria: 'Ampliar imagen de Procrisa',
          imgAlt: 'Sitio web industrial de Procrisa'
        },
        bae: {
          tag: 'Identidad · Eventos · Comunicación',
          title: 'Build Africa Expo — Identidad de marca',
          role: 'Brand Identity · Art Direction',
          context: 'Eventos · identidad multicanal',
          impact: 'Sistema modular para múltiples soportes',
          summary: 'Construí una identidad modular para conectar audiencias y sostener aplicaciones físicas y digitales.',
          p1: 'El evento necesitaba una identidad reconocible capaz de conectar empresas, instituciones y audiencias diferentes. Debía funcionar con consistencia en promoción, señalética, materiales impresos, espacios físicos y entornos digitales.',
          p2: 'Construí una identidad basada en tramas geométricas modulares, una paleta de alto contraste y jerarquías tipográficas flexibles. El sistema permite variar composiciones sin perder reconocimiento ni lógica visual.',
          result: 'Un ecosistema de marca integral con aplicaciones institucionales y promocionales, piezas para el evento, brochure y diseño web, preparado para escalar a nuevas ediciones y soportes.',
          zoomAria: 'Ampliar imagen de Build Africa Expo',
          imgAlt: 'Sistema de identidad de Build Africa Expo'
        },
        coiron: {
          tag: 'Branding · Posicionamiento',
          title: 'Coirón — Identidad institucional',
          role: 'Brand Strategy · Identidad visual',
          context: 'Consultoría · seguridad e higiene',
          impact: 'Identidad aplicada en distintos soportes',
          summary: 'Desarrollé una identidad que traduce el conocimiento técnico de la consultora en criterios visuales aplicables.',
          p1: 'Coirón, una consultora argentina de seguridad e higiene, necesitaba superar una presentación genérica y construir una identidad capaz de transmitir conocimiento técnico, confianza y profesionalismo.',
          p2: 'Desarrollé un sistema visual completo: logotipo, paleta, tipografía, criterios de composición y aplicaciones. Cada elemento fue pensado para comunicación comercial, documentación técnica, indumentaria y señalética.',
          result: 'Una marca sólida y consistente que traduce la especialización de la empresa en una presencia clara, profesional y aplicable en distintos soportes.',
          zoomAria: 'Ampliar imagen de Coirón',
          imgAlt: 'Identidad visual de Coirón aplicada'
        },
        iris: {
          tag: 'UX/UI · Producto digital',
          title: 'Iris Hotel — Experiencia digital',
          role: 'UX/UI · Diseño responsive',
          context: 'Hotelería · Senegal · 3 idiomas',
          impact: 'Consulta y reserva directa',
          summary: 'Diseñé una experiencia en tres idiomas con un recorrido directo hacia la consulta y la reserva.',
          p1: 'Iris Hotel es un hotel boutique de lujo en Toubab Dialaw, Senegal. Con una propuesta y una ubicación excepcionales, necesitaba construir una presencia digital capaz de comunicar su identidad y posicionarlo ante una audiencia internacional.',
          p2: 'Diseñé una experiencia web responsive en español, inglés y francés, con un lenguaje editorial alineado al carácter del hotel. Organicé la información de habitaciones y servicios, y sumé un buscador de disponibilidad para hacer más claro el recorrido hacia la reserva directa, priorizando el uso desde mobile.',
          result: 'Una propuesta digital consistente que presenta la experiencia del hotel, facilita la consulta y reserva en tres idiomas y ofrece un canal directo como alternativa a las plataformas intermediarias.',
          zoomAria: 'Ampliar imagen de Iris Hotel',
          imgAlt: 'Experiencia web e identidad digital de Iris Hotel'
        }
      },
      services: {
        title: 'Capacidades',
        sub: 'No siempre hace falta empezar de cero. Primero identifico qué está frenando la claridad, la confianza o la consistencia; después diseño la solución que realmente necesita el negocio.',
        idealPrefix: 'Ideal para',
        card1: {
          title: 'Product Design & UX/UI',
          desc: 'Diseño experiencias de producto desde el problema hasta la validación: discovery, research, arquitectura, flujos, wireframes y prototipos.',
          fit: 'equipos que necesitan decidir qué construir y cómo probarlo.',
          tags: ['Discovery', 'Research', 'Flows', 'Wireframes', 'Prototypes', 'WCAG']
        },
        card2: {
          title: 'Design Systems & Handoff',
          desc: 'Conecto diseño y desarrollo con componentes, criterios de uso, documentación y control de calidad visual.',
          fit: 'productos que necesitan coherencia entre equipos y plataformas.',
          tags: ['Figma', 'Tokens', 'Variables', 'Documentación', 'Design QA']
        },
        card3: {
          title: 'iTV / 10-foot UI y herramientas',
          desc: 'Diseño para pantallas de televisión, navegación con control remoto y lectura a distancia, además de dashboards y back-office.',
          fit: 'equipos que trabajan con dispositivos, información densa o tareas operativas.',
          tags: ['iTV', '10-foot UI', 'Remote control', 'Dashboards', 'Back-office']
        },
        card4: {
          title: 'Brand, web & IA aplicada',
          desc: 'Trabajo identidad y sitios construibles; uso herramientas de IA para explorar, sintetizar y acelerar tareas con revisión humana.',
          fit: 'empresas que necesitan ordenar su marca y su presencia digital.',
          tags: ['Brand Identity', 'HTML5/CSS3', 'Bootstrap', 'WordPress', 'Claude', 'Copilot', 'Figma AI', 'Gemini']
        }
      },
      method: {
        title: 'Analizar antes de diseñar. Diseñar pensando en implementar.',
        step1: {
          title: 'Analizar',
          desc: 'Contexto, objetivos, usuarios, competencia y restricciones.'
        },
        step2: {
          title: 'Definir',
          desc: 'Prioridades, estrategia, contenidos y criterios de diseño.'
        },
        step3: {
          title: 'Diseñar',
          desc: 'Experiencias, interfaces y sistemas con una razón detrás.'
        },
        step4: {
          title: 'Implementar',
          desc: 'Acompañamiento, documentación y evolución junto a los equipos.'
        }
      },
      about: {
        title: 'Me interesa el diseño que puede explicarse, implementarse y sostenerse.',
        p1: 'Soy Nicolás Scarselli, Senior Product Designer (UX/UI), Design Systems & Brand Strategist, con más de 20 años de experiencia.',
        p2: 'Mi enfoque combina diagnóstico, estrategia visual, experiencia de usuario, design systems e implementación front-end. Uso IA como apoyo para investigar, sintetizar e idear, con revisión humana en cada entrega. Primero entiendo el problema; después diseño el sistema que mejor puede resolverlo.',
        imgAlt: 'Nicolás Scarselli en su espacio de trabajo'
      },
      experience: {
        title: 'Experiencia',
        sub: 'Diseño, producto y sistemas para equipos digitales exigentes.',
        badgeCurrent: 'Actual',
        cvBtn: 'CV DIGITAL',
        cvHref: 'pdfs/nicolas-scarselli-product-designer.pdf',
        statsAria: 'Resultados destacados',
        stat1: 'suscriptores en Latinoamérica',
        stat2: 'componentes en ocho productos; 35% menos tiempo de diseño de nuevas pantallas',
        stat3: 'tickets de soporte relacionados con UX',
        item1: {
          period: 'Feb 2024 — Oct 2026',
          role: 'Senior UX/UI Designer',
          company: 'Accenture — Buenos Aires, Argentina',
          desc: 'Diseñé experiencias iTV para DIRECTV y SKY en distintas plataformas y mantuve un design system de más de 120 componentes, usado en ocho productos, que redujo cerca de 35% el tiempo de diseño.'
        },
        item2: {
          period: 'Sep 2021 — Feb 2024',
          role: 'UX/UI Designer Lead',
          company: 'DIRECTV / SKY / Vrio Corp — Buenos Aires, Argentina',
          desc: 'Diseñé más de seis productos de punta a punta y rediseñé navegaciones críticas para decodificadores; el cambio redujo 22% los tickets de soporte relacionados con UX.'
        },
        item3: {
          period: 'Nov 2020 — Sep 2021',
          role: 'UX/UI Designer',
          company: 'Red Link S.A. — Buenos Aires, Argentina',
          desc: 'Diseñé herramientas, aplicaciones y dashboards para entidades financieras, y prototipos interactivos de más de 80 pantallas por producto.'
        },
        item4: {
          period: 'Oct 2016 — Nov 2020',
          role: 'Diseñador Digital y Web Senior',
          company: 'Latcom / Contenidos Advertising — Buenos Aires, Argentina',
          desc: 'Diseñé y desarrollé sitios, micrositios, newsletters y presentaciones para más de 50 clientes, combinando UX/UI, HTML, CSS, Bootstrap y WordPress.'
        },
        item5: {
          period: 'Oct 2011 — Oct 2016',
          role: 'Diseñador UI/UX y Multimedia',
          company: 'Timwe Argentina — Buenos Aires, Argentina',
          desc: 'Diseñé portales móviles y landing pages para operadoras como Claro y Movistar, y una guía de marca interna aplicada a más de diez tipos de piezas.'
        },
        item6: {
          period: 'Jun 2006 — Sep 2011',
          role: 'Diseñador Gráfico y Web',
          company: 'Timwe Tech — Buenos Aires, Argentina',
          desc: 'Diseñé experiencias digitales y piezas de comunicación para productos y servicios.'
        },
        item7: {
          period: 'Dic 2026 — Presente',
          role: 'Senior Product Designer & Consultant',
          company: 'Freelance — Buenos Aires, Argentina',
          desc: 'Diagnóstico UX, producto digital, design systems, identidad de marca e implementación para equipos y empresas.'
        }
      },
      audit: {
        kicker: 'Análisis Web UX',
        title: '¿Tu web refleja el verdadero nivel de tu empresa?',
        desc: 'Una revisión profesional puede revelar problemas de claridad, credibilidad y experiencia antes de que inviertas en un rediseño completo. Recibe un diagnóstico directo y prioridades concretas para decidir el próximo paso.',
        btn: 'Solicitar análisis',
        mailSubject: 'Solicitud de Análisis Web UX',
        small: 'Diagnóstico · prioridades · recomendaciones'
      },
      contact: {
        hiringTitle: 'Equipos y Reclutamiento',
        hiringIntro: 'Product Designer · UX/UI · Design Systems · WCAG · Figma · iTV / 10-foot UI',
        modality: 'Modalidad a conversar según el equipo y el proyecto.',
        cvLink: 'Descargar CV',
        projectsTitle: 'Proyectos y Diagnóstico',
        projectsIntro: 'Diagnóstico UX, branding, design systems y productos digitales escalables.',
        emailLabel: 'Email',
        phoneLabel: 'Teléfono',
        locationLabel: 'Ubicación',
        locationValue: 'Buenos Aires, Argentina',
        photoLabel: 'Fotografía ↗'
      },
      footer: {
        metaCopy: '© 2026 Nicolás Scarselli · Buenos Aires · ',
        moreInfo: 'MÁS INFORMACIÓN',
        backToTop: 'Volver arriba ↑'
      },
      dialog: {
        closeAria: 'Cerrar'
      }
    },
    en: {
      htmlLang: 'en',
      meta: {
        title: 'Nicolás Scarselli — Senior Product Designer | UX/UI & Design Systems',
        description: 'Nicolás Scarselli — Senior Product Designer (UX/UI), Design Systems & Brand Strategist. Product design, digital systems, and buildable brands.'
      },
      nav: {
        logoAria: 'Nicolás Scarselli - Home',
        projects: 'Projects',
        services: 'Services',
        method: 'Method',
        about: 'About',
        experience: 'Experience',
        store: 'Store',
        talk: 'Let’s talk',
        langAria: 'Switch language to Spanish',
        langBtn: 'ES',
        themeAria: 'Toggle theme',
        menuAriaOpen: 'Open menu',
        menuAriaClose: 'Close menu'
      },
      hero: {
        title: 'PRODUCT DESIGN AND SYSTEMS',
        role: 'Nicolás Scarselli — Senior Product Designer (UX/UI), Design Systems & Brand Strategist.',
        lead: 'I turn complex problems into clear, coherent, and buildable digital products, design systems, and brands.',
        cta: 'View selected cases',
        secondaryCta: 'Resume / Direct contact',
        metricsAria: 'Experience and results',
        metric1: '20+ years',
        metric2: 'DIRECTV / SKY / ACCENTURE / RED LINK',
        metric3: '8M–10M+ users',
        metric4: '-35% design time',
        metric5: '-30% handoff rework',
        metric6: '-22% UX tickets',
        portraitAlt: 'Professional portrait of Nicolás Scarselli',
        captionRole: 'Senior Product Designer',
        captionSkills: 'UX/UI · Design Systems · Brand'
      },
      projects: {
        heading: 'Selected Work',
        sub: 'Product, systems, and digital brands shaped by context, decisions, and impact.',
        behanceLink: 'View all on Behance ↗',
        viewFullProject: 'View full project ↗',
        filterAria: 'Filter projects',
        filterAll: 'All',
        filterProduct: 'Product & Systems',
        filterBrand: 'Brand & Web',
        metaRole: 'Role',
        metaContext: 'Context / year',
        metaImpact: 'Impact',
        caseDetails: 'View context and process',
        resultLabel: 'Outcome',
        directv: {
          tag: 'Digital Product · Design Systems',
          title: 'DIRECTV — QATAR 2022 Statistics Portal',
          role: 'Product Design · UX/UI',
          context: 'DIRECTV · iTV · 2022',
          impact: '8M–10M+ users',
          summary: 'Reworked TV statistics browsing with clear hierarchy, remote-control navigation, and at-a-distance readability.',
          caseLink: 'Ask about this case',
          p1: 'The portal had to operate on TV through a 10-foot interface with remote control navigation and lean-back viewing. The previous version packed too much data into dense lists with weak hierarchy, creating high cognitive load for quick consultations.',
          p2: 'I restructured the visual architecture and flows using perceptual principles, sharper hierarchies, and reusable components. The system prioritized instant recognition over continuous reading, accounting for varying set-top box constraints.',
          result: 'A clearer, consistent stats experience with reduced reading friction and a unified visual language across screens, states, and devices.',
          zoomAria: 'Enlarge DIRECTV image',
          imgAlt: 'DIRECTV statistics portal on television screen'
        },
        procrisa: {
          tag: 'Strategy · Identity · Web',
          title: 'Procrisa — Industrial Digital Presence',
          role: 'UX/UI · Web · WordPress',
          context: 'Industry · digital catalog',
          impact: 'Responsive, manageable website',
          summary: 'Structured a broad industrial offer into a clear, maintainable digital catalog.',
          p1: 'Procrisa needed to present a broad technical catalog of PVC apertures without overwhelming visitors. The legacy presence fell short of the company’s manufacturing quality and made key technical information hard to discover.',
          p2: 'I defined a simplified information architecture, grouped products by user intent, prototyped the responsive experience in Figma, and developed the interface. The WordPress implementation maintained visual rigor while enabling easy content management.',
          result: 'A responsive, professional, and manageable website featuring a structured catalog, editable content, and a much sharper presentation of technical capabilities.',
          zoomAria: 'Enlarge Procrisa image',
          imgAlt: 'Procrisa industrial website'
        },
        bae: {
          tag: 'Identity · Events · Communication',
          title: 'Build Africa Expo — Brand Identity',
          role: 'Brand Identity · Art Direction',
          context: 'Events · multi-channel identity',
          impact: 'Modular system across touchpoints',
          summary: 'Built a modular identity to connect audiences across physical and digital applications.',
          p1: 'The expo required a distinctive brand identity capable of connecting diverse companies, institutions, and attendees. It had to perform consistently across promotional collateral, signage, print, physical venues, and digital environments.',
          p2: 'I built an identity anchored in modular geometric patterns, high-contrast color palettes, and flexible typographic hierarchies. The system allows broad compositional variation without losing brand recognition or visual coherence.',
          result: 'A comprehensive brand ecosystem spanning corporate and promo materials, event assets, brochures, and web design, primed to scale across future editions.',
          zoomAria: 'Enlarge Build Africa Expo image',
          imgAlt: 'Build Africa Expo identity system'
        },
        coiron: {
          tag: 'Branding · Positioning',
          title: 'Coirón — Institutional Identity',
          role: 'Brand Strategy · Visual Identity',
          context: 'Consultancy · safety and hygiene',
          impact: 'Identity applied across touchpoints',
          summary: 'Translated the consultancy’s technical expertise into practical visual identity guidelines.',
          p1: 'Coirón, an Argentine occupational safety and environmental consultancy, needed to move past a generic look to project technical authority, trust, and senior professionalism.',
          p2: 'I developed a comprehensive visual system: logotype, color palette, typography, layout guidelines, and branded touchpoints. Every component was designed for commercial communications, technical reports, uniforms, and signage.',
          result: 'A solid, consistent brand that translates deep industry specialization into a clear, credible presence across all physical and digital touchpoints.',
          zoomAria: 'Enlarge Coirón image',
          imgAlt: 'Applied visual identity of Coirón'
        },
        iris: {
          tag: 'UX/UI · Digital Product',
          title: 'Iris Hotel — Digital Experience',
          role: 'UX/UI · Responsive design',
          context: 'Hospitality · Senegal · 3 languages',
          impact: 'Direct inquiry and booking',
          summary: 'Designed a three-language experience with a direct path to inquiry and booking.',
          p1: 'Iris Hotel is a luxury boutique hotel in Toubab Dialaw, Senegal. With an exceptional offering and location, it needed a digital presence that articulated its character and positioned it for a discerning international audience.',
          p2: 'I crafted a responsive website experience in Spanish, English, and French with an editorial tone tailored to the property’s aesthetic. I structured room and amenity details and introduced an intuitive availability search to streamline direct bookings, with mobile-first usability.',
          result: 'A cohesive digital experience that communicates the hotel ambiance, facilitates multi-language browsing and booking, and provides a powerful direct channel alongside third-party OTAs.',
          zoomAria: 'Enlarge Iris Hotel image',
          imgAlt: 'Web experience and digital identity for Iris Hotel'
        }
      },
      services: {
        title: 'Capabilities',
        sub: 'You do not always need to start from scratch. First, I identify what is hindering clarity, trust, or consistency; then I design the solution your business genuinely needs.',
        idealPrefix: 'Best for',
        card1: {
          title: 'Product Design & UX/UI',
          desc: 'I design product experiences from problem framing through validation: discovery, research, information architecture, flows, wireframes, and prototypes.',
          fit: 'teams that need to decide what to build and how to test it.',
          tags: ['Discovery', 'Research', 'Flows', 'Wireframes', 'Prototypes', 'WCAG']
        },
        card2: {
          title: 'Design Systems & Handoff',
          desc: 'I connect design and development through reusable components, usage criteria, documentation, and visual quality assurance.',
          fit: 'products that need consistency across teams and platforms.',
          tags: ['Figma', 'Tokens', 'Variables', 'Documentation', 'Design QA']
        },
        card3: {
          title: 'iTV / 10-foot UI and tools',
          desc: 'I design TV interfaces, remote-control navigation, and at-a-distance readability, as well as dashboards and back-office tools.',
          fit: 'teams working with devices, dense information, or operational workflows.',
          tags: ['iTV', '10-foot UI', 'Remote control', 'Dashboards', 'Back-office']
        },
        card4: {
          title: 'Brand, Web & Applied AI',
          desc: 'I work on identities and buildable websites; I use AI tools to explore, synthesize, and support tasks with human review.',
          fit: 'businesses that need a clearer brand and digital presence.',
          tags: ['Brand Identity', 'HTML5/CSS3', 'Bootstrap', 'WordPress', 'Claude', 'Copilot', 'Figma AI', 'Gemini']
        }
      },
      method: {
        title: 'Analyze before designing. Design ready for implementation.',
        step1: {
          title: 'Analyze',
          desc: 'Context, business goals, user needs, competitors, and constraints.'
        },
        step2: {
          title: 'Define',
          desc: 'Priorities, overarching strategy, content structure, and design principles.'
        },
        step3: {
          title: 'Design',
          desc: 'Experiences, interfaces, and visual systems grounded in clear purpose.'
        },
        step4: {
          title: 'Implement',
          desc: 'Hands-on collaboration, engineering handoff, documentation, and continuous evolution.'
        }
      },
      about: {
        title: 'I care about design that can be explained, implemented, and sustained.',
        p1: 'I am Nicolás Scarselli, Senior Product Designer (UX/UI), Design Systems & Brand Strategist, with 20+ years of experience.',
        p2: 'My approach fuses diagnostic analysis, visual strategy, user experience, design systems, and front-end implementation. I use AI to support research, synthesis, and ideation, with human review on every deliverable. First, I understand the core problem; then, I design the system that best solves it.',
        imgAlt: 'Nicolás Scarselli at his workspace'
      },
      experience: {
        title: 'Experience',
        sub: 'Design, product strategy, and design systems for demanding digital teams.',
        badgeCurrent: 'Current',
        cvBtn: 'DIGITAL RESUME',
        cvHref: 'pdfs/nicolas-scarselli-product-designer_en.pdf',
        statsAria: 'Selected results',
        stat1: 'subscribers across Latin America',
        stat2: 'components across eight products; 35% less time to design new screens',
        stat3: 'UX-related support tickets',
        item1: {
          period: 'Feb 2024 — Oct 2026',
          role: 'Senior UX/UI Designer',
          company: 'Accenture — Buenos Aires, Argentina',
          desc: 'I designed iTV experiences for DIRECTV and SKY across platforms and maintained a design system of 120+ components used across eight products, reducing new-screen design time by about 35%.'
        },
        item2: {
          period: 'Sep 2021 — Feb 2024',
          role: 'UX/UI Designer Lead',
          company: 'DIRECTV / SKY / Vrio Corp — Buenos Aires, Argentina',
          desc: 'I designed more than six products end to end and redesigned critical set-top box navigation, reducing UX-related support tickets by 22%.'
        },
        item3: {
          period: 'Nov 2020 — Sep 2021',
          role: 'UX/UI Designer',
          company: 'Red Link S.A. — Buenos Aires, Argentina',
          desc: 'I designed tools, applications, and dashboards for financial institutions, and interactive prototypes with more than 80 screens per product.'
        },
        item4: {
          period: 'Oct 2016 — Nov 2020',
          role: 'Senior Digital & Web Designer',
          company: 'Latcom / Contenidos Advertising — Buenos Aires, Argentina',
          desc: 'I designed and developed websites, microsites, newsletters, and presentations for 50+ clients, combining UX/UI, HTML, CSS, Bootstrap, and WordPress.'
        },
        item5: {
          period: 'Oct 2011 — Oct 2016',
          role: 'UI/UX & Multimedia Designer',
          company: 'Timwe Argentina — Buenos Aires, Argentina',
          desc: 'I designed mobile portals and landing pages for carriers such as Claro and Movistar, and an internal brand guide used across more than ten types of materials.'
        },
        item6: {
          period: 'Jun 2006 — Sep 2011',
          role: 'Graphic & Web Designer',
          company: 'Timwe Tech — Buenos Aires, Argentina',
          desc: 'Designed digital experiences and communication assets for products and services.'
        },
        item7: {
          period: 'Dec 2026 — Present',
          role: 'Senior Product Designer & Consultant',
          company: 'Freelance — Buenos Aires, Argentina',
          desc: 'UX diagnosis, digital product design, design systems, brand identity, and implementation for teams and businesses.'
        }
      },
      audit: {
        kicker: 'Web UX Audit',
        title: 'Does your website reflect your company’s true caliber?',
        desc: 'A professional review uncovers clarity, trust, and usability friction before you commit to an expensive redesign. Get an objective diagnostic with concrete, prioritized steps for your next phase.',
        btn: 'Request audit',
        mailSubject: 'Web UX Audit Request',
        small: 'Diagnostic · priorities · recommendations'
      },
      contact: {
        hiringTitle: 'Teams & Recruiting',
        hiringIntro: 'Product Designer · UX/UI · Design Systems · WCAG · Figma · iTV / 10-foot UI',
        modality: 'Working arrangement to discuss based on the team and project.',
        cvLink: 'Download resume',
        projectsTitle: 'Projects & Diagnosis',
        projectsIntro: 'UX diagnosis, branding, design systems, and scalable digital products.',
        emailLabel: 'Email',
        phoneLabel: 'Phone',
        locationLabel: 'Location',
        locationValue: 'Buenos Aires, Argentina',
        photoLabel: 'Photography ↗'
      },
      footer: {
        metaCopy: '© 2026 Nicolás Scarselli · Buenos Aires · ',
        moreInfo: 'MORE INFORMATION',
        backToTop: 'Back to top ↑'
      },
      dialog: {
        closeAria: 'Close'
      }
    }
  };

  const STORAGE_KEY = 'portfolio_lang';

  function getSavedLang() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === 'es' || stored === 'en') return stored;
    } catch (e) { }

    const browserLang = (navigator.language || navigator.userLanguage || '').toLowerCase();
    return browserLang.startsWith('es') ? 'es' : 'en';
  }

  function setLanguage(lang) {
    const t = translations[lang] || translations.es;

    // 1. Update <html> attribute
    document.documentElement.lang = t.htmlLang;

    // 2. Update page title & meta description
    if (t.meta) {
      document.title = t.meta.title;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) metaDesc.setAttribute('content', t.meta.description);
    }

    // 3. Update all elements with data-i18n
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      const val = getProp(t, key);
      if (val !== undefined) {
        el.textContent = val;
      }
    });

    // 4. Update elements with data-i18n-attr (e.g. data-i18n-attr="aria-label:nav.langAria")
    document.querySelectorAll('[data-i18n-attr]').forEach(el => {
      const spec = el.getAttribute('data-i18n-attr');
      // format: "attr:key,attr2:key2"
      spec.split(',').forEach(pair => {
        const [attr, key] = pair.split(':').map(s => s.trim());
        const val = getProp(t, key);
        if (attr && val !== undefined) {
          el.setAttribute(attr, val);
        }
      });
    });

    // 5. Update audit email link subject
    const auditBtn = document.querySelector('.audit a.btn');
    if (auditBtn && t.audit && t.audit.mailSubject) {
      const encodedSubject = encodeURIComponent(t.audit.mailSubject);
      auditBtn.href = `mailto:scarselli.nicolas@gmail.com?subject=${encodedSubject}`;
    }

    // 6. Update Lang Toggle button visual label & aria
    const langBtn = document.querySelector('#lang-toggle');
    if (langBtn) {
      langBtn.textContent = t.nav.langBtn;
      langBtn.setAttribute('aria-label', t.nav.langAria);
    }

    // 7. Persist choice
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) { }
  }

  function getProp(obj, path) {
    return path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
  }

  // Initialize language switch handler
  window.addEventListener('DOMContentLoaded', () => {
    const langBtn = document.querySelector('#lang-toggle');
    let currentLang = getSavedLang();

    setLanguage(currentLang);

    if (langBtn) {
      langBtn.addEventListener('click', () => {
        currentLang = currentLang === 'es' ? 'en' : 'es';
        setLanguage(currentLang);
      });
    }
  });
})();
