// English translations (en-US)

import type { Translations } from "./fr";

export const en: Translations = {
  // Navigation
  nav: {
    home: "Home",
    blog: "Blog",
    articles: "Articles",
    brand: "Engineer Portfolio",
    about: "About",
    caseStudies: "Case studies",
    expertises: "Expertises",
    experience: "Experience",
    posts: "Posts",
  },

  // Common
  common: {
    readMore: "Read more",
    published: "Published on",
    backToHome: "Back to home",
    backToBlog: "Back to blog",
    tableOfContents: "Table of contents",
    loading: "Loading...",
    error: "Error",
  },

  // Homepage
  home: {
    experiences: "Experiences",
    connect: "Connect with me",
    seeAllPosts: "See all posts",
    latestPosts: "Latest Posts",
    heroLabel: "Explore & Iterate",
    heroSubtitle: "Software Engineer & Systems Architect",
    seeExperienceBtn: "See Experience",
    // Section labels
    keyDifferentiators: "KEY DIFFERENTIATORS",
    coreCompetencies: "CORE COMPETENCIES",
    professionalJourney: "PROFESSIONAL JOURNEY",
    publishedArticles: "PUBLISHED ARTICLES",
    // Case studies
    caseStudiesLabel: "CASE STUDIES",
    caseStudiesTitle: "Measured results",
    caseStudyProblem: "Problem",
    caseStudyApproach: "Approach",
    caseStudyResults: "Results",
    caseStudyStack: "Stack",
    caseStudyDetails: "See details",
    // Key Differentiators
    differentiatorQuote2:
      "\"Great engineering isn't just about writing code. It's about creating systems that endure and evolve, at the shifting nexus of users and business alike.\"",
    // Technical Mastery
    technicalMasteryTitle: "Areas of Technical Mastery",
    skillArchitectureTitle: "Technical Architecture",
    skillArchitectureDesc:
      "Designing end-to-end systems with a focus on microservices, event-driven architectures, and cloud-native solutions that scale.",
    skillFullstackTitle: "Full-stack Excellence",
    skillFullstackDesc:
      "Comprehensive development capabilities across the entire stack, from pixel-perfect UIs to robust backend services.",
    skillLeadershipTitle: "Team Leadership",
    skillLeadershipDesc:
      "Mentoring developers and fostering engineering culture through code reviews, pair programming, and technical workshops.",
    skillIntegrationTitle: "Systems Integration",
    skillIntegrationDesc:
      "Connecting disparate enterprise systems with clean APIs, messaging patterns, and data flow architectures.",
    skillPerformanceTitle: "Performance Optimization",
    skillPerformanceDesc:
      "Profiling, benchmarking, and tuning applications for maximum throughput and minimal latency.",
    // Timeline
    timelineTitle: "The Timeline",
    showMore: "SHOW MORE",
    // Hero diagram: one-line notes per node (grounded in the experiences)
    diagram: {
      label: "Interactive figure: an agent loop",
      orchestrator: "orchestrator",
      notes: {
        orchestrator: "Systems that endure and evolve",
        plan: "Discovery and architecture before writing code",
        act: "Ship incrementally through automated CI/CD",
        observe: "End-to-end observability and real-world feedback",
        reflect: "Continuous improvement of practices and legacy",
        tools: "Clean APIs, messaging patterns, data flows",
        memory: "Shared architecture, mentoring, upskilled teams",
        human: "Code review and pair programming",
      },
    },
  },

  // Blog
  blog: {
    title: "Blog",
    subtitle: "My thoughts and discoveries",
    noPosts: "No posts available at the moment.",
    readingTime: "min read",
    shareOn: "Share on",
    copyLink: "Copy link",
    linkCopied: "Link copied!",
  },

  // Footer
  footer: {
    madeWith: "Made with",
    by: "by",
    copyright: "© {year} Kevin Pennarun. All rights reserved.",
  },

  // 404
  notFound: {
    title: "Page not found",
    message: "Sorry, the page you are looking for does not exist.",
    backHome: "Back to home",
  },

  // SEO
  seo: {
    defaultTitle: "Agado Dev - Kevin Pennarun",
    defaultDescription:
      "Kevin Pennarun, software engineer and systems architect: measured case studies, career and technical articles.",
  },

  // Aria labels
  aria: {
    toggleDarkMode: "Toggle dark mode",
    switchToLight: "Switch to light mode",
    switchToDark: "Switch to dark mode",
    toggleLanguage: "Change language",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    skipToContent: "Skip to main content",
  },
};
