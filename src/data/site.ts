import type { Category } from './types';

export const site = {
  name: 'Mohammed Benkharraz',
  initials: 'MB',
  role: 'Data Engineering & AI Engineering',
  headline: 'Building Intelligent Data Systems.',
  location: 'Agadir, Morocco',
  email: 'benkharrazmohammed2@gmail.com',
  github: 'https://github.com/mohammedben10',
  linkedin: 'https://www.linkedin.com/in/mohammedben10/',
  cvPath: '/cv/Mohammed_Benkharraz_CV.pdf',
  url: 'https://mohammedben10.github.io/portfolio/',
  availability: 'Open to a PFE internship — Data Engineering & AI',
  description:
    'Portfolio of Mohammed Benkharraz — Data Engineering & AI Engineering. ELT pipelines with Airflow and dbt, Kafka and Spark streaming, grounded RAG assistants, transactional APIs and analytics benchmarks. Every result verified with a local run.',
};

export const navItems = [
  { label: 'About', href: '/#about', index: '01' },
  { label: 'Skills', href: '/#skills', index: '02' },
  { label: 'Work', href: '/#work', index: '03' },
  { label: 'Academic', href: '/#academic', index: '04' },
  { label: 'Journey', href: '/#journey', index: '05' },
  { label: 'Contact', href: '/#contact', index: '06' },
];

export const heroStack = [
  'Airflow',
  'dbt',
  'Kafka',
  'Spark',
  'PostgreSQL',
  'FastAPI',
  'Docker',
  'RAG',
  'PyTorch',
];

export const systemLayers = [
  {
    icon: 'inbox' as const,
    title: 'Ingest',
    detail: 'REST APIs · event streams · policy documents',
  },
  {
    icon: 'workflow' as const,
    title: 'Process',
    detail: 'Airflow · dbt · Kafka · Spark Structured Streaming',
  },
  {
    icon: 'database' as const,
    title: 'Store',
    detail: 'PostgreSQL · Parquet · ChromaDB',
  },
  {
    icon: 'sparkles' as const,
    title: 'Serve',
    detail: 'FastAPI · grounded RAG with citations · dashboards',
  },
];

export const heroStats = [
  { value: '10', label: 'case studies' },
  { value: '5', label: 'personal projects' },
  { value: '5', label: 'academic projects' },
];

export const about = {
  paragraphs: [
    "I'm a Master's student in Data Analysis & Artificial Intelligence at Université Ibn Zohr in Agadir, and I build the whole path a data product needs — ingestion, storage, transformation, serving and, when it earns its place, a grounded AI layer on top.",
    "My work sits where data engineering meets AI engineering: Airflow-orchestrated ELT with dbt-tested marts, Kafka and Spark pipelines that reason about event time, and retrieval-augmented assistants that cite the exact documents they used. I care about the unglamorous parts — idempotent loads, row locks, quality gates, tests — because that is what makes a system dependable.",
    'This portfolio is the record of that work. Every project page shows what was built, how it flows, which problems came up along the way and the numbers from a local run — or says plainly that it is academic, collaborative or still in development.',
  ],
  facts: [
    { label: 'Location', value: 'Agadir, Morocco' },
    {
      label: 'Education',
      value: "Master d'Excellence Data Analysis & AI, Université Ibn Zohr (2025–2027)",
    },
    { label: 'Focus', value: 'Data Engineering · AI Engineering · Data Science · Generative AI · RAG' },
    { label: 'Languages', value: 'Arabic (native) · Amazigh (native) · French (B1/B2) · English (B1/B2)' },
    { label: 'Status', value: 'Open to a 6-month PFE internship (2027)' },
  ],
  principles: [
    {
      title: 'Verified over claimed',
      body: 'Every metric on this site comes from a test run, a committed report or a local session on 2026-12-15. Nothing is estimated to look better.',
    },
    {
      title: 'Correctness before speed',
      body: 'Quality gates, grouped cross-validation, pessimistic locks and correctness tests sit inside the pipeline — not in a slide deck.',
    },
    {
      title: 'Own the full path',
      body: 'From the first connector to the interface someone actually uses: pipelines, storage, APIs and the UI on top.',
    },
  ],
};

export interface SkillGroup {
  title: string;
  blurb: string;
  items: string[];
}

export const usedSkillGroups: SkillGroup[] = [
  {
    title: 'Languages',
    blurb: 'Used across pipelines, services and interfaces',
    items: ['Python', 'SQL', 'PHP', 'JavaScript'],
  },
  {
    title: 'Data Engineering',
    blurb: 'Orchestration, streaming, lakehouse & analytical engines',
    items: [
      'Apache Airflow',
      'dbt',
      'Apache Kafka',
      'Apache Spark',
      'Structured Streaming',
      'Apache Hudi',
      'MinIO',
      'Pandas',
      'Polars',
      'DuckDB',
      'Parquet · PyArrow',
      'Docker Compose',
    ],
  },
  {
    title: 'AI & Machine Learning',
    blurb: 'Retrieval, NLP and applied ML in shipped projects',
    items: [
      'LangChain',
      'Google Gemini',
      'ChromaDB',
      'RAG with citations',
      'scikit-learn',
      'TF-IDF · Linear SVM · SBERT',
      'PyTorch',
      'joblib',
    ],
  },
  {
    title: 'Backend, Data Stores & Tools',
    blurb: 'APIs, databases and the tooling around them',
    items: [
      'FastAPI',
      'Pydantic v2',
      'Symfony · Doctrine',
      'Laravel',
      'Django',
      'PostgreSQL',
      'MySQL',
      'SQLite',
      'REST APIs',
      'Git · GitHub',
      'Linux',
      'pytest · Playwright',
    ],
  },
];

export const courseworkSkills: SkillGroup = {
  title: 'Academic coursework & team projects',
  blurb: 'Studied in class or exercised in team projects outside the case studies above.',
  items: [
    'Java · Spring Boot',
    'Talend',
    'SSAS · SQL Server',
    'Power BI',
    'TensorFlow · Keras',
    'YOLOv8 · OpenCV',
    'gRPC · Protocol Buffers',
  ],
};

export const learningSkills: SkillGroup = {
  title: 'Currently learning',
  blurb: 'Studied through courses and unfinished local exercises — not claimed as project or professional experience.',
  items: ['Databricks', 'Snowflake', 'Azure data services', 'MLOps · MLflow'],
};

export const experience = [
  {
    company: 'RAMSA — Régie Autonome Multiservices d’Agadir',
    role: 'Web & Data Engineering Intern',
    period: 'Apr 2024 – Jun 2024',
    location: 'Agadir, Morocco',
    points: [
      'Built a Laravel + MySQL platform to centralise operational data flows into one secure, single source of truth.',
      'Modelled complex relational schemas and optimised SQL queries to speed up decision-support reporting.',
      'Implemented granular access control and CRUD features to protect the integrity of the data handled by the agency.',
    ],
  },
  {
    company: 'Weblinking',
    role: 'Full-Stack Web Developer Intern',
    period: 'Jul 2023 – Aug 2023',
    location: 'Agadir, Morocco',
    points: [
      'Developed dynamic web modules across front-end and back-end for client projects.',
      'Integrated asynchronous requests to cut latency and keep interfaces responsive.',
      'Handled corrective maintenance and wrote technical documentation for the delivered applications.',
    ],
  },
];

export const education = [
  {
    period: '2025 – 2027',
    degree: "Master d'Excellence Data Analysis & Artificial Intelligence",
    school: 'Université Ibn Zohr — Agadir, Morocco',
    focus: 'Large-scale data architectures, machine learning and deploying AI solutions in industrial settings.',
  },
  {
    period: '2024 – 2025',
    degree: "Licence d'Excellence Data Analysis & Artificial Intelligence",
    school: 'Université Ibn Zohr — Agadir, Morocco',
    focus: 'Statistical analysis, predictive modelling and software engineering fundamentals applied to data.',
  },
  {
    period: '2022 – 2024',
    degree: 'DUT Génie Informatique',
    school: 'École Supérieure de Technologie (EST) — Guelmim, Morocco',
    focus: 'Algorithms, web development, operating systems and relational database management.',
  },
];

export const exploring = [
  {
    name: 'Databricks',
    tag: 'Hands-on exercises',
    note: 'Lakehouse patterns, notebooks and Spark in a managed workspace.',
  },
  {
    name: 'Snowflake',
    tag: 'Studying',
    note: 'Cloud data warehouse fundamentals and SQL modelling.',
  },
  {
    name: 'Azure',
    tag: 'Studying',
    note: 'Cloud data services and where they fit a modern data platform.',
  },
  {
    name: 'MLOps',
    tag: 'Early scaffold',
    note: 'MLflow tracking, model packaging and CI with GitHub Actions.',
  },
];

export const moreRepos = [
  {
    name: 'movie-recommendation-platform',
    href: 'https://github.com/mohammedben10/movie-recommendation-platform',
    description:
      'FastAPI recommendation API combining SVD collaborative filtering with a content-based engine. Fork; my scope: CF + CBF engines, trained CBF artifact, tests.',
    meta: 'Academic · fork',
  },
  {
    name: 'my-leaves',
    href: 'https://github.com/mohammedben10/my-leaves',
    description:
      'Django gateway and gRPC inference service around a ResNet18 leaf-disease classifier. Academic group project with four contributors.',
    meta: 'Academic · group',
  },
  {
    name: 'yolov8-realtime-object-detection',
    href: 'https://github.com/mohammedben10/yolov8-realtime-object-detection',
    description:
      'YOLOv8 + OpenCV + Flask dashboard for real-time detection. Fork; my scope: evaluation layer, voice alert bridge, ego-lane and traffic-light logic.',
    meta: 'Academic · fork',
  },
];

/** Short discipline label shown on cards and used by the section filters. */
export const projectTracks: Record<string, string> = {
  'ecommerce-elt-airflow-dbt': 'Data Engineering',
  'enterprise-rag-assistant': 'AI Engineering',
  smartstock: 'Backend & Data',
  'kafka-spark-realtime-pipeline': 'Data Engineering',
  'analytics-engine': 'Analytics',
  covoiturage: 'Web · Symfony',
  'learnsight-dropout-prediction': 'Big Data · Lakehouse',
  'supportai-rag-assistant': 'NLP · ML Serving',
  'roomiq-smarthotel': 'IoT · ML · Django',
  'nanogpt-scaling-laws': 'Deep Learning',
};

export interface ProjectFilter {
  label: string;
  /** null = show everything in the section */
  slugs: string[] | null;
}

export const projectFilters: Record<Category, ProjectFilter[]> = {
  personal: [
    { label: 'All', slugs: null },
    { label: 'Data Engineering', slugs: ['ecommerce-elt-airflow-dbt', 'kafka-spark-realtime-pipeline'] },
    { label: 'AI Engineering', slugs: ['enterprise-rag-assistant'] },
    { label: 'Backend & Data', slugs: ['smartstock'] },
    { label: 'Analytics', slugs: ['analytics-engine'] },
  ],
  academic: [
    { label: 'All', slugs: null },
    { label: 'Web & IoT', slugs: ['covoiturage', 'roomiq-smarthotel'] },
    { label: 'Big Data', slugs: ['learnsight-dropout-prediction'] },
    { label: 'ML & NLP', slugs: ['supportai-rag-assistant', 'nanogpt-scaling-laws'] },
  ],
};
