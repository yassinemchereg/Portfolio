import { text, type Localized } from "./profile";

export type ProjectCategory = "engineering" | "mobile" | "internship" | "algorithms";

type DiagramNode = {
  name: string | Localized;
  detail: Localized;
  kind: "client" | "gateway" | "server" | "data" | "worker" | "mobile";
};

export type Project = {
  id: string;
  category: ProjectCategory;
  name: string;
  kind: Localized;
  status: Localized;
  period?: string;
  summary: Localized;
  problem: Localized;
  solution: Localized;
  architecture: Localized;
  challenge: Localized;
  contributions: Localized[];
  implemented?: Localized[];
  planned?: Localized[];
  stack: string[];
  plannedStack?: string[];
  diagram: { title?: Localized; caption?: Localized; layout?: "examples"; stages: DiagramNode[][] };
  repo?: string;
  demo?: string;
  screenshot?: { src: string; alt: Localized; width: number; height: number };
  theme: "emerald" | "blue" | "amber";
};

export const projects: Project[] = [
  {
    id: "edik", category: "engineering", name: "EDIK", kind: text("Flagship engineering project", "Projet d’ingénierie principal"),
    status: text("In development", "En développement"), period: "2026–2027",
    summary: text(
      "Enterprise Document Intelligence & Knowledge. A document platform designed to answer questions from PDFs and cite the passages behind each answer.",
      "Enterprise Document Intelligence & Knowledge. Une plateforme documentaire conçue pour répondre aux questions à partir de PDF et citer les passages utilisés.",
    ),
    problem: text(
      "As a document collection grows, keyword search makes it harder to find a specific answer and trace it back to a source.",
      "Quand le volume de documents augmente, la recherche par mots-clés rend difficile l’obtention d’une réponse précise et la vérification de sa source.",
    ),
    solution: text(
      "The design combines document management, semantic and keyword search, permission-aware retrieval and a RAG assistant that returns citations.",
      "La conception associe gestion documentaire, recherche sémantique et par mots-clés, filtrage selon les droits d’accès et assistant RAG avec citations.",
    ),
    architecture: text(
      "The React client goes through Spring Cloud Gateway to Spring Boot document services and a FastAPI chat service. The target indexing flow sends a document ID through RabbitMQ to a Python worker, which extracts and chunks text, generates embeddings and indexes them in pgvector.",
      "Le client React passe par Spring Cloud Gateway pour joindre les services documentaires Spring Boot et l’API de conversation FastAPI. Le flux d’indexation cible transmet un identifiant de document via RabbitMQ à un worker Python, qui extrait et découpe le texte, génère les embeddings et les indexe avec pgvector.",
    ),
    challenge: text(
      "PDF extraction and embedding generation can take longer than an HTTP request should wait. I designed the queue boundary so ingestion can return promptly and hand off the expensive work using only a document ID.",
      "L’extraction de PDF et la génération d’embeddings peuvent dépasser le délai acceptable d’une requête HTTP. J’ai conçu la séparation par file de messages pour répondre rapidement et déléguer le traitement à partir d’un simple identifiant.",
    ),
    contributions: [
      text("Analyzed requirements, modeled the domain with UML and designed the database and service boundaries.", "Analyse des besoins, modélisation UML et conception de la base et des frontières de services."),
      text("Contributed to backend development and designed the asynchronous ingestion and RAG workflows.", "Contribution au backend et conception des flux asynchrones d’ingestion et de RAG."),
      text("Organized the work using Scrum practices and GitHub Projects.", "Organisation du travail avec Scrum et GitHub Projects."),
    ],
    implemented: [
      text("React starter, Spring Cloud Gateway routing and a Spring Boot document-list endpoint.", "Structure React, routage Spring Cloud Gateway et point d’accès Spring Boot pour lister les documents."),
      text("PostgreSQL/pgvector schema, Docker Compose infrastructure and a RabbitMQ consumer skeleton.", "Schéma PostgreSQL/pgvector, infrastructure Docker Compose et squelette de consommateur RabbitMQ."),
      text("FastAPI health endpoint and chat API contract with a placeholder response.", "Point d’accès de santé FastAPI et contrat d’API de conversation avec réponse provisoire."),
    ],
    planned: [
      text("PDF upload and storage, extraction, chunking, embeddings and vector indexing.", "Téléversement et stockage des PDF, extraction, découpage, embeddings et indexation vectorielle."),
      text("Hybrid search, source citations, Keycloak authentication and document-level permissions.", "Recherche hybride, citations, authentification Keycloak et droits d’accès par document."),
    ],
    stack: ["Java", "Spring Boot", "Spring Cloud Gateway", "React", "TypeScript", "FastAPI", "RabbitMQ", "PostgreSQL", "pgvector", "Docker"],
    plannedStack: ["Keycloak", "MinIO"],
    diagram: {
      caption: text("Target ingestion flow", "Flux d’ingestion cible"),
      stages: [
        [{ name: "React → Spring Cloud Gateway", detail: text("Upload request", "Requête de téléversement"), kind: "gateway" }],
        [{ name: "Document service → RabbitMQ", detail: text("Spring Boot publishes a document ID", "Spring Boot publie un identifiant de document"), kind: "server" }],
        [{ name: "Python worker → pgvector", detail: text("Extract, embed and index", "Extraire, vectoriser et indexer"), kind: "worker" }],
      ],
    },
    repo: "https://github.com/EDIK-PFA/EDIK-Platform", theme: "emerald",
  },
  {
    id: "cicd", category: "engineering", name: "CI/CD Observability Platform", kind: text("Distributed systems", "Systèmes distribués"),
    status: text("Academic prototype", "Prototype académique"),
    summary: text(
      "A Spring Boot platform that brings build, deployment and test execution data into one view of a CI/CD pipeline.",
      "Une plateforme Spring Boot qui rassemble les données de compilation, de déploiement et de tests d’un pipeline CI/CD.",
    ),
    problem: text(
      "A build’s outcome is difficult to follow when pipeline, deployment and test data live in separate systems.",
      "Le résultat d’un build est difficile à suivre lorsque les données de pipeline, de déploiement et de tests sont isolées.",
    ),
    solution: text(
      "The team exposes a build summary across services, with a fallback when a downstream service fails, and uses idempotency keys for repeated creation requests.",
      "L’équipe expose un résumé de build entre services, avec un mode dégradé en cas de défaillance, et utilise des clés d’idempotence pour les requêtes de création répétées.",
    ),
    architecture: text(
      "Spring Cloud provides gateway routing, configuration and Eureka discovery. Pipeline, Deployment and Test Results services own PostgreSQL, MySQL and MongoDB data respectively. Service calls use OpenFeign and Resilience4j.",
      "Spring Cloud assure le routage, la configuration et la découverte via Eureka. Les services Pipeline, Déploiement et Résultats de tests possèdent respectivement leurs données PostgreSQL, MySQL et MongoDB. Les appels passent par OpenFeign et Resilience4j.",
    ),
    challenge: text(
      "Retries can create duplicate build or deployment records. The public evaluation branch includes idempotency handling and integration tests around repeated requests.",
      "Les nouvelles tentatives peuvent créer des doublons de build ou de déploiement. La branche publique d’évaluation contient un mécanisme d’idempotence et des tests d’intégration pour les requêtes répétées.",
    ),
    contributions: [text(
      "Collaborated on a Spring Boot microservices platform for tracking builds, deployments and test runs.",
      "Contribution à une plateforme de microservices Spring Boot pour suivre les builds, les déploiements et les tests.",
    )],
    planned: [text(
      "The evaluation branch includes an initial change-data-capture setup with Redpanda and Debezium. Downstream analytics with Airflow and Snowflake remain planned.",
      "La branche d’évaluation contient une première configuration de capture des changements avec Redpanda et Debezium. Les traitements analytiques Airflow et Snowflake restent prévus.",
    )],
    stack: ["Java", "Spring Boot", "Spring Cloud", "OpenFeign", "Resilience4j", "PostgreSQL", "MySQL", "MongoDB", "Docker"],
    diagram: {
      stages: [
        [{ name: "Spring Cloud Gateway", detail: text("CI/CD API entry point", "Point d’entrée des API CI/CD"), kind: "gateway" }],
        [
          { name: text("Pipeline", "Pipeline"), detail: text("PostgreSQL", "PostgreSQL"), kind: "data" },
          { name: text("Deployment", "Déploiement"), detail: text("MySQL", "MySQL"), kind: "data" },
          { name: text("Test results", "Tests"), detail: text("MongoDB", "MongoDB"), kind: "data" },
        ],
        [{ name: text("Build summary", "Synthèse du build"), detail: text("Service calls via OpenFeign and Resilience4j", "Appels entre services via OpenFeign et Resilience4j"), kind: "server" }],
      ],
    },
    repo: "https://github.com/yassinemchereg/CICD-Observability-Platform", theme: "blue",
  },
  {
    id: "memora", category: "mobile", name: "Memora", kind: text("Mobile & applied AI", "Mobile et IA appliquée"),
    status: text("Public prototype", "Prototype public"),
    summary: text(
      "A native Android notebook with Firebase sync and an AI assistant that can retrieve related notes by meaning.",
      "Un carnet Android natif avec synchronisation Firebase et assistant IA capable de retrouver des notes par leur sens.",
    ),
    problem: text("Keyword matching can miss a note when a question uses different words.", "La recherche par mots-clés peut manquer une note si la question est formulée autrement."),
    solution: text(
      "The Android app supports sign-in, note management and assistant chat. The Python backend embeds note text and uses vector similarity to retrieve context for the assistant.",
      "L’application Android gère la connexion, les notes et la conversation avec l’assistant. Le backend Python transforme le texte en embeddings et récupère le contexte par similarité vectorielle.",
    ),
    architecture: text(
      "Kotlin and Firebase support the mobile app. Retrofit connects it to FastAPI, where Sentence Transformers and FAISS handle retrieval and a Groq-hosted model generates a response.",
      "Kotlin et Firebase alimentent l’application mobile. Retrofit la relie à FastAPI, où Sentence Transformers et FAISS assurent la recherche et un modèle hébergé par Groq génère la réponse.",
    ),
    challenge: text(
      "To retrieve notes that share meaning even when they use different terms, I experimented with embeddings, FAISS nearest-neighbor retrieval and RAG.",
      "Pour retrouver des notes de même sens malgré un vocabulaire différent, j’ai expérimenté les embeddings, la recherche de voisins proches avec FAISS et le RAG.",
    ),
    contributions: [text("Built the mobile and backend integration and experimented with a note retrieval and question-answering pipeline.", "Développement de l’intégration mobile/backend et expérimentation d’un flux de recherche et de questions-réponses sur les notes.")],
    stack: ["Kotlin", "Android SDK", "Firebase", "FastAPI", "Sentence Transformers", "FAISS", "Groq"],
    diagram: {
      stages: [
        [{ name: "Kotlin · Android", detail: text("Notes synced with Firebase", "Notes synchronisées avec Firebase"), kind: "mobile" }],
        [{ name: "FastAPI", detail: text("Assistant requests via Retrofit", "Requêtes de l’assistant via Retrofit"), kind: "server" }],
        [{ name: "FAISS → Groq", detail: text("Retrieve relevant notes and generate an answer", "Retrouver les notes pertinentes et générer une réponse"), kind: "worker" }],
      ],
    },
    repo: "https://github.com/yassinemchereg/Memora", theme: "amber",
  },
  {
    id: "fadaa", category: "internship", name: "Fadaa Locative", kind: text("Internship · IRMA Service", "Stage · IRMA Service"),
    status: text("Internship case study", "Étude de cas de stage"), period: "2026",
    summary: text("A rental management platform with subscription plans, trial activation, resource quotas and audit logging.", "Une plateforme de gestion locative avec abonnements, activation des essais, quotas et journalisation."),
    problem: text("Owners and agencies needed one place to manage rental records and subscription entitlements.", "Les propriétaires et agences avaient besoin de centraliser les dossiers locatifs et les droits associés aux abonnements."),
    solution: text("I implemented backend rules for trial subscriptions, resource limits and key operations that needed an audit trail.", "J’ai implémenté les règles backend des essais, des limites de ressources et des opérations nécessitant une trace d’audit."),
    architecture: text("React integrates with FastAPI REST endpoints backed by PostgreSQL relational data.", "React communique avec des API REST FastAPI et une base relationnelle PostgreSQL."),
    challenge: text("Removing a property could affect units, leases and payments. I applied entity-specific rules and used a soft-deletion field to preserve historical records.", "La suppression d’un bien pouvait affecter les unités, les baux et les paiements. J’ai appliqué des règles propres à chaque entité et utilisé la suppression logique pour conserver l’historique."),
    contributions: [text("Implemented subscriptions, automated trial activation, quotas, audit logging and soft deletion, and worked on React integration.", "Implémentation des abonnements, des essais automatiques, des quotas, de la journalisation et de la suppression logique, avec intégration React.")],
    stack: ["Python", "FastAPI", "React", "PostgreSQL", "REST APIs", "Git"],
    diagram: {
      stages: [
        [{ name: "React", detail: text("Property management interface", "Interface de gestion locative"), kind: "client" }],
        [{ name: "FastAPI", detail: text("Subscriptions, quotas and audit rules", "Abonnements, quotas et règles d’audit"), kind: "server" }],
        [{ name: "PostgreSQL", detail: text("Rental records and history", "Dossiers locatifs et historique"), kind: "data" }],
      ],
    },
    theme: "emerald",
  },
  {
    id: "jobgate", category: "internship", name: "JobGate", kind: text("Internship · Guidya", "Stage · Guidya"),
    status: text("Internship case study", "Étude de cas de stage"), period: "2025",
    summary: text("A recruitment platform that connects skills assessment results with relevant job profiles.", "Une plateforme de recrutement qui associe les résultats des évaluations à des profils métiers."),
    problem: text("Candidates needed a way to see how their tested technical and cognitive skills mapped to job opportunities.", "Les candidats avaient besoin de relier leurs compétences techniques et cognitives évaluées aux débouchés professionnels."),
    solution: text("The project combined candidate assessments and scoring with skills-based job recommendations in English and French.", "Le projet associait évaluations et scoring à des recommandations d’emploi selon les compétences, en français et en anglais."),
    architecture: text("React assessment interfaces call Django REST APIs with JWT authentication. The team worked with SQLite locally and PostgreSQL for integration.", "Les interfaces d’évaluation React appellent les API REST Django avec authentification JWT. L’équipe utilisait SQLite en local et PostgreSQL pour l’intégration."),
    challenge: text("Local database schemas and datasets had diverged. I helped organize migrations to align the team’s database structures and integrate our work.", "Les schémas et jeux de données locaux avaient divergé. J’ai aidé à organiser les migrations pour aligner les structures de base et intégrer le travail de l’équipe."),
    contributions: [text("Built assessment interfaces, organized technical questions and contributed to recommendations and REST API integration.", "Création des interfaces d’évaluation, organisation des questions techniques et contribution aux recommandations et à l’intégration des API REST.")],
    stack: ["Python", "Django REST Framework", "React", "PostgreSQL", "SQLite", "JWT"],
    diagram: {
      stages: [
        [{ name: "React", detail: text("Candidate assessment interface", "Interface d’évaluation des candidats"), kind: "client" }],
        [{ name: "Django REST Framework", detail: text("Scoring, recommendations and JWT", "Scoring, recommandations et JWT"), kind: "server" }],
        [{ name: "PostgreSQL · SQLite", detail: text("Integration and local environments", "Environnements d’intégration et local"), kind: "data" }],
      ],
    },
    theme: "blue",
  },
  {
    id: "emsi-connect", category: "mobile", name: "EMSI Connect", kind: text("Academic mobile app", "Application mobile académique"),
    status: text("Coursework project", "Projet de cours"),
    summary: text("A Flutter coursework app that brings student screens, course lists, forms and multimedia exercises together.", "Une application Flutter de cours qui réunit écrans étudiants, listes de cours, formulaires et exercices multimédias."),
    problem: text("I needed one application to practice how Flutter widgets, navigation and asynchronous interactions fit together.", "Je voulais réunir dans une application les widgets Flutter, la navigation et les interactions asynchrones."),
    solution: text("I built separate screens for sign-in and registration, student details, courses, settings and multimedia exercises.", "J’ai créé des écrans de connexion, d’inscription, de détails étudiants, de cours, de paramètres et d’exercices multimédias."),
    architecture: text("Flutter and Dart organize the app into individual screens, using widgets and local state for interactive views.", "Flutter et Dart structurent l’application en écrans, avec des widgets et un état local pour les vues interactives."),
    challenge: text("The exercises helped me manage form validation, screen state and multimedia selection independently within the same app.", "Les exercices m’ont appris à gérer séparément la validation des formulaires, l’état des écrans et la sélection de médias au sein de la même application."),
    contributions: [text("Developed Flutter screens, validated forms, added navigation, dynamic lists and image selection.", "Développement des écrans Flutter, validation des formulaires, navigation, listes dynamiques et sélection d’images.")],
    stack: ["Flutter", "Dart", "Image Picker"],
    diagram: {
      stages: [
        [{ name: "Flutter · Dart", detail: text("Mobile application", "Application mobile"), kind: "mobile" }],
        [{ name: text("Screen widgets", "Widgets d’écran"), detail: text("Navigation and local state", "Navigation et état local"), kind: "client" }],
        [{ name: text("Forms · Multimedia", "Formulaires · Multimédia"), detail: text("Input validation and image selection", "Validation des saisies et sélection d’images"), kind: "worker" }],
      ],
    },
    repo: "https://github.com/yassinemchereg/EMSI_Connect", theme: "amber",
  },
  {
    id: "leetcode", category: "algorithms", name: "LeetCode Solutions", kind: text("Algorithms & data structures", "Algorithmique et structures de données"),
    status: text("Practice repository", "Dépôt d’exercices"),
    summary: text(
      "My Java and C++ solutions for algorithm practice, including hash maps, string grouping and linked lists.",
      "Mes solutions en Java et C++ pour m’entraîner à l’algorithmique, notamment les tables de hachage, le regroupement de chaînes et les listes chaînées.",
    ),
    problem: text(
      "Working through short problems helps me recognize when a data structure simplifies an algorithm.",
      "Résoudre des problèmes courts m’aide à reconnaître quand une structure de données simplifie un algorithme.",
    ),
    solution: text(
      "Two Sum uses a hash map to look up earlier values. Group Anagrams uses sorted strings as keys. Merge Two Sorted Lists rebuilds the result by linking existing nodes.",
      "Two Sum utilise une table de hachage pour retrouver les valeurs déjà parcourues. Group Anagrams utilise des chaînes triées comme clés. Merge Two Sorted Lists relie les nœuds existants.",
    ),
    architecture: text(
      "The repository has separate Java and C++ source files named for each problem, so readers can jump straight to an implementation.",
      "Le dépôt contient des fichiers Java et C++ distincts, nommés par problème, pour accéder directement à chaque implémentation.",
    ),
    challenge: text(
      "I practiced using a hash map to find a complement in Two Sum without scanning the rest of the array for every value.",
      "Dans Two Sum, je me suis entraîné à chercher un complément dans une table de hachage sans parcourir le reste du tableau pour chaque valeur.",
    ),
    contributions: [text(
      "Wrote and collected individual practice solutions in Java and C++.",
      "Écriture et regroupement de solutions d’entraînement en Java et C++.",
    )],
    stack: ["Java", "C++"],
    diagram: {
      title: text("Solution patterns", "Approches de résolution"),
      layout: "examples",
      stages: [
        [{ name: "Two Sum", detail: text("Java · Hash map lookup", "Java · Recherche par table de hachage"), kind: "data" }],
        [{ name: "Group Anagrams", detail: text("C++ · Sorted keys and hash buckets", "C++ · Clés triées et regroupement par hachage"), kind: "worker" }],
        [{ name: "Merge Two Sorted Lists", detail: text("Java · Linked-list pointers", "Java · Pointeurs de listes chaînées"), kind: "gateway" }],
      ],
    },
    repo: "https://github.com/yassinemchereg/leetcode", theme: "amber",
  },
];

export const experience = [
  {
    company: "IRMA Service", role: text("Full-Stack Developer Intern", "Stagiaire en développement full-stack"),
    location: text("Casablanca, Morocco", "Casablanca, Maroc"), dates: text("Jul – Aug 2026", "Juil. – Août 2026"),
    project: "Fadaa Locative", projectId: "fadaa",
    contributions: [
      text("Built subscription plans, automated trials and usage quotas in FastAPI.", "Développement des abonnements, essais automatiques et quotas d’utilisation avec FastAPI."),
      text("Added audit logging and soft deletion to preserve rental history, and integrated features into React.", "Ajout de la journalisation et de la suppression logique pour préserver l’historique locatif, puis intégration côté React."),
    ],
    stack: ["FastAPI", "React", "PostgreSQL", "Docker"],
  },
  {
    company: "Guidya", role: text("Full-Stack Developer Intern", "Stagiaire en développement full-stack"),
    location: text("UM6P, Benguerir, Morocco", "UM6P, Benguerir, Maroc"), dates: text("Jul – Aug 2025", "Juil. – Août 2025"),
    project: "JobGate", projectId: "jobgate",
    contributions: [
      text("Built candidate assessment interfaces and integrated evaluation and job recommendation features with REST APIs.", "Création d’interfaces d’évaluation et intégration des fonctionnalités d’évaluation et de recommandation via API REST."),
      text("Helped organize technical questions and reconcile database migrations across the team.", "Contribution à l’organisation des questions techniques et à l’harmonisation des migrations de base entre développeurs."),
    ],
    stack: ["Django REST Framework", "React", "PostgreSQL", "JWT"],
  },
  {
    company: "1337 Coding School", role: text("Mobile Developer Intern", "Stagiaire en développement mobile"),
    location: text("Khouribga, Morocco", "Khouribga, Maroc"), dates: text("Mar 2024", "Mars 2024"),
    project: "CoderTasks",
    contributions: [
      text("Developed a native Android task manager with authentication, reminders and progress tracking.", "Développement d’un gestionnaire de tâches Android natif avec authentification, rappels et suivi de la progression."),
      text("Built its screens in XML and used Firebase Authentication and Realtime Database.", "Création des écrans en XML avec Firebase Authentication et Realtime Database."),
    ],
    stack: ["Java", "Android SDK", "XML", "Firebase"],
  },
];
