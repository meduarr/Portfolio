/* ==========================================================================
   PORTFÓLIO — MARIA EDUARDA
   Traduções (PT/EN)

   Como funciona:
   - O português é o texto que já está no index.html.
   - Cada elemento com data-i18n="chave" recebe, em inglês, o valor de
     I18N.en["chave"]. Pode conter HTML simples (<strong>, <span>).
   - I18N.ui guarda textos usados só pelo JavaScript, nos dois idiomas.

   Para traduzir um texto novo: coloque data-i18n="minha.chave" no HTML e
   adicione "minha.chave": "texto em inglês" aqui.
   ========================================================================== */

const I18N = {
  en: {
    /* Página */
    "meta.title": "Maria Eduarda | Developer",
    "meta.description":
      "Portfolio of Maria Eduarda, a developer passionate about turning ideas into real solutions with technology.",

    /* Cabeçalho e menu */
    "header.brandLabel": "Go to the top",
    "header.tagline": "// My digital space",
    "nav.label": "Main navigation",
    "nav.home": "home",
    "nav.about": "about",
    "nav.skills": "skills",
    "nav.projects": "projects",
    "nav.contact": "contact",
    "lang.label": "Language",

    /* Apresentação */
    "hero.logoLabel": "Logo with the initials ME",
    "hero.status": "Open to new projects",
    "hero.season": "Happy holidays and a 2027 full of code!",
    "hero.socialLabel": "Professional networks",
    "hero.cv": "Résumé",
    "hero.cvDownload": "Download résumé (PDF)",
    "hero.role": "Developer",
    "hero.text":
      "I build solutions that make everyday life simpler and more efficient. <strong>Playing with code,</strong> a developer passionate about turning ideas into real solutions with technology.",
    "hero.ctaProjects": "See projects",
    "hero.ctaContact": "Get in touch",
    "hero.scrollLabel": "Scroll to the next section",

    /* Sobre Mim */
    "about.title": "About Me",
    "about.subtitle": "A little about the person behind the code.",
    "about.code1": '"new projects"',
    "about.code2": '"internship or job opportunities in development"',


    /* Minhas Skills */
    "skills.title": "My Skills",
    "skills.subtitle": "Technologies and tools I use to bring projects to life.",
    "tech.structure": "structure",
    "tech.style": "styling",
    "tech.language": "language",
    "tech.backend": "back-end",
    "tech.database": "database",
    "tech.icons": "icons",
    "tech.library": "library",
    "tech.email": "email",
    "tech.build": "build",

    /* Projetos */
    "projects.title": "Featured projects",
    "projects.subtitle":
      "From institutional websites to a complete management system: a bit of my growth.",
    "projects.aiNote": "Built with the help of artificial intelligence (Claude)",
    "projects.visit": "Visit site",
    "projects.github": "View on GitHub",

    "p1.type": "Institutional website",
    "p1.title": "Professional Website <span>| Psychologist Dálete Cabral</span>",
    "p1.desc":
      "Institutional website for a psychologist, with a professional presentation, information about her services and contact channels.",
    "p1.goal":
      "Introduce the professional and her approach (Cognitive Behavioral Therapy), explain the services offered and make it easy to book appointments through the contact channels and WhatsApp.",

    "p2.type": "University outreach project",
    "p2.desc":
      "Website built in a university outreach project to share information about the Tambaú Fair, in João Pessoa, Brazil.",
    "p2.goal":
      "Promote the Tambaú Fair by presenting the fair, its vendors, handicrafts and typical food, and encourage conscious consumption and a sustainable economy.",

    "p4.type": "Desktop system · Management",
    "p4.title": "SnackFlow <span>| Snack bar management</span>",
    "p4.desc":
      "Management system for snack bars: orders with automatic numbering, real-time kitchen tracking, cash register control and sales reports.",
    "p4.goal":
      "Organize the flow of orders from the counter to the kitchen, with automatic numbering, payment by cash, PIX or card (with change calculation), opening and closing the cash register and sales reports, all saved in SQLite without losing data.",

    "p5.type": "Website with booking",
    "p5.title": "Barbearia Prime <span>| Online booking</span>",
    "p5.desc":
      "Barbershop website with a catalog of haircuts and services, search and category filters, promotions and a booking form with date and time selection.",
    "p5.goal":
      "Bring together the catalog of haircuts and services, search with category filters, promotions and a booking form with date and time selection.",

    /* Detalhes do projeto */
    "modal.goal": "Purpose",
    "modal.site": "Website",
    "modal.close": "Close details",

    /* Contato e rodapé */
    "contact.title": "Connect with me",
    "contact.subtitle":
      "Have an idea, an opportunity or just want to chat about code? Reach out!",
    "contact.whatsapp": "Let's talk",
    "footer.top": "Back to top",
  },

  /* Textos usados apenas pelo JavaScript */
  ui: {
    pt: {
      menuOpen: "Abrir menu",
      menuClose: "Fechar menu",
      start: "Ver detalhes do projeto",
      imageAlt: "Tela inicial do projeto",
      whatsappSoon:
        "WhatsApp em breve! Enquanto isso, me chame pelo LinkedIn ou e-mail.",
    },
    en: {
      menuOpen: "Open menu",
      menuClose: "Close menu",
      start: "View project details",
      imageAlt: "Home screen of the project",
      whatsappSoon:
        "WhatsApp coming soon! Meanwhile, reach me on LinkedIn or by email.",
    },
  },
};
