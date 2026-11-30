// French translations (fr-FR)

export const fr = {
  // Navigation
  nav: {
    home: "Accueil",
    blog: "Articles",
    articles: "Articles",
    brand: "Portfolio Ingénieur",
    about: "À propos",
    caseStudies: "Études de cas",
    expertises: "Expertises",
    experience: "Expérience",
    posts: "Articles",
  },

  // Common
  common: {
    readMore: "Lire la suite",
    published: "Publié le",
    backToHome: "Retour à l’accueil",
    backToBlog: "Retour aux articles",
    tableOfContents: "Table des matières",
    loading: "Chargement...",
    error: "Erreur",
  },

  // Homepage
  home: {
    experiences: "Expériences",
    connect: "Me contacter",
    seeAllPosts: "Voir tous les articles",
    latestPosts: "Derniers articles",
    heroLabel: "Explorer & Itérer",
    heroSubtitle: "Ingénieur Logiciel & Architecte Systèmes",
    seeExperienceBtn: "Voir l’expérience",
    // Section labels
    keyDifferentiators: "POINTS FORTS",
    coreCompetencies: "COMPÉTENCES CLÉS",
    professionalJourney: "PARCOURS PROFESSIONNEL",
    publishedArticles: "ARTICLES PUBLIÉS",
    // Case studies
    caseStudiesLabel: "ÉTUDES DE CAS",
    caseStudiesTitle: "Des résultats mesurés",
    caseStudyProblem: "Problème",
    caseStudyApproach: "Approche",
    caseStudyResults: "Résultats",
    caseStudyStack: "Stack",
    caseStudyDetails: "Voir le détail",
    // Key Differentiators
    differentiatorQuote2:
      '"Le bon engineering, ce n’est pas seulement écrire du code. C’est créer des systèmes qui perdurent et évoluent, à la croisée des besoins utilisateurs et des enjeux métier."',
    // Technical Mastery
    technicalMasteryTitle: "Domaines d’expertise technique",
    skillArchitectureTitle: "Architecture technique",
    skillArchitectureDesc:
      "Conception de systèmes de bout en bout avec un focus sur les microservices, les architectures événementielles et les solutions cloud-native évolutives.",
    skillFullstackTitle: "Excellence Full-stack",
    skillFullstackDesc:
      "Capacités de développement complètes sur toute la stack, des interfaces pixel-perfect aux services backend robustes.",
    skillLeadershipTitle: "Leadership technique",
    skillLeadershipDesc:
      "Mentorat de développeurs et développement de la culture engineering à travers les revues de code, le pair programming et les ateliers techniques.",
    skillIntegrationTitle: "Intégration de systèmes",
    skillIntegrationDesc:
      "Interconnexion de systèmes d’entreprise hétérogènes via des APIs propres, des patterns de messaging et des architectures de flux de données.",
    skillPerformanceTitle: "Optimisation des performances",
    skillPerformanceDesc:
      "Profilage, benchmarking et optimisation des applications pour un débit maximal et une latence minimale.",
    // Timeline
    timelineTitle: "La chronologie",
    showMore: "VOIR +",
    // Hero diagram: one-line notes per node (grounded in the experiences)
    diagram: {
      label: "Schéma interactif : boucle d’un agent",
      orchestrator: "orchestrateur",
      notes: {
        orchestrator: "Des systèmes qui perdurent et évoluent",
        plan: "Discovery et architecture avant d’écrire le code",
        act: "Livrer par incréments via une CI/CD automatisée",
        observe: "Observabilité de bout en bout, retours utilisateurs",
        reflect: "Amélioration continue des pratiques et du legacy",
        tools: "APIs propres, patterns de messaging, flux de données",
        memory: "Architecture partagée, mentorat, montée en compétences",
        human: "Revue de code et pair programming",
      },
    },
  },

  // Blog
  blog: {
    title: "Articles",
    subtitle: "Mes réflexions et découvertes",
    noPosts: "Aucun article disponible pour le moment.",
    readingTime: "min de lecture",
    shareOn: "Partager sur",
    copyLink: "Copier le lien",
    linkCopied: "Lien copié !",
  },

  // Footer
  footer: {
    madeWith: "Fait avec",
    by: "par",
    copyright: "© {year} Kevin Pennarun. Tous droits réservés.",
  },

  // 404
  notFound: {
    title: "Page introuvable",
    message: "Désolé, la page que vous recherchez n’existe pas.",
    backHome: "Retour à l’accueil",
  },

  // SEO
  seo: {
    defaultTitle: "Agado Dev - Kevin Pennarun",
    defaultDescription:
      "Kevin Pennarun, ingénieur logiciel et architecte systèmes : études de cas mesurées, parcours et articles techniques.",
  },

  // Aria labels
  aria: {
    toggleDarkMode: "Basculer le mode sombre",
    switchToLight: "Passer en mode clair",
    switchToDark: "Passer en mode sombre",
    toggleLanguage: "Changer de langue",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    skipToContent: "Aller au contenu principal",
  },
};

export type Translations = typeof fr;
