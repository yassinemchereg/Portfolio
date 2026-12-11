export const locales = ["en", "fr"] as const;
export type Locale = typeof locales[number];
export type Localized = Record<Locale, string>;

export const text = (en: string, fr: string): Localized => ({ en, fr });

type Contact = {
  github?: string;
  linkedin?: string;
  email?: string;
  resume: Partial<Record<Locale, string>>;
};

export const profile = {
  name: "Yassine Mchereg",
  location: text("Casablanca, Morocco", "Casablanca, Maroc"),
  role: text("Final-year software engineering student", "Élève ingénieur en informatique en dernière année"),
  availability: text("Available for PFE · February 2027", "Disponible pour un PFE · Février 2027"),
  duration: text("4–6 months", "4 à 6 mois"),
  headline: text("I build reliable", "Je conçois des"),
  headlineAccent: text("backend systems.", "systèmes backend."),
  intro: text(
    "Final-year software engineering student at EMSI Casablanca. I build with Java and Spring Boot and explore how distributed systems and AI can solve practical problems.",
    "Élève ingénieur à l’EMSI Casablanca, je développe avec Java et Spring Boot et j’explore les systèmes distribués et l’IA à travers des problèmes concrets.",
  ),
  about: [
    text(
      "I’m in my final year at EMSI Casablanca, specializing in Information Systems Development. I started in mobile development and have since worked across Android apps, full-stack platforms and backend services.",
      "Je suis en dernière année à l’EMSI Casablanca, en spécialité Développement des systèmes d’information. J’ai débuté dans le développement mobile, puis travaillé sur des applications Android, des plateformes full-stack et des services backend.",
    ),
    text(
      "I’m most interested in what happens behind an interface. My internships taught me to think about data integrity and business rules, and my academic work has brought me into microservices, asynchronous processing and document retrieval.",
      "Je m’intéresse surtout à ce qui se passe derrière une interface. Mes stages m’ont amené à travailler sur l’intégrité des données et les règles métier. Mes projets académiques m’ont ensuite conduit vers les microservices, le traitement asynchrone et la recherche documentaire.",
    ),
  ],
  interests: text(
    "Backend architecture, distributed systems, full-stack and mobile development, cloud and DevOps",
    "Architecture backend, systèmes distribués, développement full-stack et mobile, cloud et DevOps",
  ),
  languages: text("Arabic · English · French", "Arabe · Anglais · Français"),
  core: ["Java", "Spring Boot", "React", "Python", "PostgreSQL", "Docker"],
  contact: {
    github: "https://github.com/yassinemchereg",
    linkedin: "https://www.linkedin.com/in/mcheregyassine",
    email: "yassinemchereg@gmail.com",
    resume: {
      en: "/resume/yassine-mchereg-en.pdf",
      fr: "/resume/yassine-mchereg-fr.pdf",
    },
  } as Contact,
};

export type SkillGroup = {
  icon: "code" | "server" | "layout" | "phone" | "database" | "network" | "layers" | "lock" | "boxes" | "brain" | "workflow" | "wrench";
  category: Localized;
  used: string[];
  learning?: string[];
};

export const skills: SkillGroup[] = [
  { icon: "code", category: text("Languages", "Langages"), used: ["Java", "Python", "JavaScript", "TypeScript", "Kotlin", "Dart", "C++", "C#", "SQL"] },
  { icon: "server", category: text("Backend", "Backend"), used: ["Spring Boot", "Spring Cloud", "FastAPI", "Django REST Framework", "ASP.NET Core"], learning: ["Spring Security"] },
  { icon: "layout", category: text("Frontend", "Frontend"), used: ["React", "Next.js", "HTML5", "CSS3"] },
  { icon: "phone", category: text("Mobile", "Mobile"), used: ["Android SDK", "Flutter", "React Native", "Firebase"] },
  { icon: "database", category: text("Databases", "Bases de données"), used: ["PostgreSQL", "MySQL", "MongoDB", "SQLite", "Oracle Database", "Redis"], learning: ["pgvector"] },
  { icon: "network", category: text("Architecture", "Architecture"), used: ["Microservices", "REST APIs", "Layered Architecture", "MVC"], learning: ["Event-driven architecture"] },
  { icon: "layers", category: text("Messaging", "Messagerie"), used: ["RabbitMQ"], learning: ["Kafka", "Debezium"] },
  { icon: "lock", category: text("Authentication", "Authentification"), used: ["JWT", "Firebase Authentication"], learning: ["Keycloak", "OAuth 2.0"] },
  { icon: "boxes", category: text("DevOps", "DevOps"), used: ["Docker", "Git", "GitHub", "Azure DevOps"] },
  { icon: "brain", category: text("AI & Data", "IA et données"), used: ["RAG", "Embeddings", "FAISS", "Sentence Transformers", "Pandas", "Scikit-learn"], learning: ["PyTorch", "Airflow", "Snowflake"] },
  { icon: "workflow", category: text("Methods", "Méthodes"), used: ["Agile", "Scrum", "UML"] },
  { icon: "wrench", category: text("Development tools", "Outils de développement"), used: ["IntelliJ IDEA", "VS Code", "Android Studio", "Postman", "JUnit", "Mockito"] },
];

export const labels = {
  home: text("Home", "Accueil"),
  about: text("About", "À propos"),
  experience: text("Experience", "Expérience"),
  projects: text("Projects", "Projets"),
  skills: text("Skills", "Compétences"),
  contact: text("Contact", "Contact"),
  cv: text("Download CV", "Télécharger le CV"),
  work: text("View my work", "Voir mes projets"),
  selectedWork: text("Selected projects", "Projets sélectionnés"),
  experienceTitle: text("Experience", "Expérience"),
  details: text("Read case study", "Lire l’étude de cas"),
  closeDetails: text("Hide case study", "Replier l’étude de cas"),
  source: text("Source code", "Code source"),
  demo: text("Live demo", "Démo en ligne"),
  problem: text("The problem", "Le problème"),
  solution: text("Technical approach", "Approche technique"),
  architecture: text("Architecture", "Architecture"),
  repositoryStructure: text("Repository structure", "Structure du dépôt"),
  contributions: text("My contributions", "Mes contributions"),
  challenge: text("Engineering challenge", "Défi technique"),
  implemented: text("Implemented in the public code", "Implémenté dans le dépôt public"),
  planned: text("Planned functionality", "Fonctionnalités prévues"),
  stack: text("Technology stack", "Technologies"),
  inPractice: text("Used in projects or coursework", "Utilisées en projet ou en cours"),
  learning: text("Currently exploring", "En cours d’apprentissage"),
  skip: text("Skip to content", "Aller au contenu"),
  nav: text("Main navigation", "Navigation principale"),
  menu: text("Menu", "Menu"),
  theme: text("Switch color theme", "Changer de thème"),
  back: text("Back to top", "Retour en haut"),
  language: text("Languages", "Langues"),
  interests: text("Engineering interests", "Intérêts techniques"),
  contactTitle: text("Let’s get in touch.", "Échangeons ensemble."),
  contactCopy: text(
    "I’m looking for a 4–6 month end-of-studies internship starting in February 2027, and I’d be happy to discuss backend and software engineering opportunities.",
    "Je recherche un stage PFE de 4 à 6 mois à partir de février 2027. Je serais ravi d’échanger sur les opportunités en développement backend et en génie logiciel.",
  ),
  email: text("Email me", "Me contacter par e-mail"),
};
