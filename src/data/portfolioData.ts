export type ProjectCategory = 'all' | 'data-ai' | 'backend' | 'fullstack';

export interface ProjectLink {
  label: string;
  href: string;
  kind: 'github' | 'docs' | 'live';
}

export interface ProjectItem {
  id: 'sentientschema' | 'job-portal-api' | 'shophub';
  index: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  summary: string;
  problemContext: string;
  highlights: string[];
  stack: string[];
  architectureNotes: {
    step: string;
    detail: string;
  }[];
  links: ProjectLink[];
  featured?: boolean;
}

export interface ExperienceItem {
  index: string;
  role: string;
  company: string;
  period: string;
  focus: string;
  highlights: string[];
  technologies: string[];
}

export interface SkillGroup {
  index: string;
  category: string;
  items: string[];
}

export interface CredentialItem {
  index: string;
  title: string;
  issuer: string;
  kind: 'Achievement' | 'Certification';
  description: string;
  url: string;
  linkLabel: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  score: string;
  note: string;
}

export const PROFILE = {
  name: 'Sakshi Pawar',
  role: 'Computer Science Engineering Student & Software Developer',
  headline: 'Engineering reliable backends, APIs, and intelligent data workflows.',
  summary:
    'Computer Science Engineering student with a 9.32 CGPA and hands-on experience in Java, Spring Boot, SQL, and web development. I build REST APIs, database-driven systems, authentication layers, and automated schema change detection tools.',
  email: 'pawarsakshee25@gmail.com',
  phoneDisplay: '(+91) 9356856211',
  phoneHref: 'tel:+919356856211',
  github: 'https://github.com/Sakshee3725',
  linkedin: 'https://www.linkedin.com/in/sakshi-pawar-417546348',
  resumePath: '/assets/aistudio/Sakshi_Pawar_Resume_dc1ed83a.pdf',
  location: 'Maharashtra, India',
};

export const HERO_METRICS = [
  {
    value: '9.32',
    unit: 'CGPA',
    label: 'B.Tech in Computer Science & Engineering',
  },
  {
    value: '1st & 2nd',
    unit: 'Rank',
    label: '9.70 FY · 9.45 SY Academic Standing',
  },
  {
    value: 'SIH 2024',
    unit: 'Finalist',
    label: 'Smart India Hackathon National Finals',
  },
  {
    value: '7',
    unit: 'Verified',
    label: 'Oracle, AWS, NPTEL & HackerRank Credentials',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'sentientschema',
    index: '01',
    title: 'SentientSchema',
    subtitle: 'An Agentic Platform for Data Engineering',
    category: 'data-ai',
    categoryLabel: 'Data Engineering · Generative AI',
    featured: true,
    summary:
      'Streams live database schema changes via Apache Kafka, analyzes drift with Google Gemini and LangChain4j, and generates safe Flyway migration scripts backed by PostgreSQL rollback support.',
    problemContext:
      'Manual schema checks frequently miss column additions, deletions, or type changes until downstream queries break. SentientSchema automates drift detection and proposes reviewable fixes immediately as schema events arrive.',
    highlights: [
      'Built an agentic platform to detect column additions, deletions, and type changes automatically instead of manual checking.',
      'Used Apache Kafka to stream live schema-change events from the database so drifts are detected as soon as they happen.',
      'Integrated Google Gemini API using LangChain4j to analyze the drift and generate Flyway migration scripts for safe schema updates.',
      'Used Flyway and PostgreSQL to version and apply database migrations with rollback support to keep schema history consistent.',
      'Built a React dashboard to display live drifts, migration status, and change history for straightforward monitoring.',
    ],
    stack: ['Apache Kafka', 'Google Gemini API', 'LangChain4j', 'Flyway', 'PostgreSQL', 'React.js'],
    architectureNotes: [
      {
        step: 'Event Ingestion',
        detail: 'Database DDL changes are published onto Apache Kafka topics for immediate downstream processing.',
      },
      {
        step: 'Drift Reasoning',
        detail: 'LangChain4j orchestrates Google Gemini API analysis to classify the schema delta and author a safe Flyway script.',
      },
      {
        step: 'Versioned Execution',
        detail: 'Flyway applies versioned migrations against PostgreSQL with rollback safety and surfaces history in the React UI.',
      },
    ],
    links: [
      {
        label: 'GitHub Repository',
        href: 'https://github.com/Sakshee3725/SentientSchema---An-agentic-platform-for-data-engineering-and-self-healing-schema-evolution',
        kind: 'github',
      },
      {
        label: 'API Documentation',
        href: 'https://documenter.getpostman.com/view/52428610/2sBYHUTztf',
        kind: 'docs',
      },
    ],
  },
  {
    id: 'job-portal-api',
    index: '02',
    title: 'Job Portal API',
    subtitle: 'Backend REST Service with JWT Authentication',
    category: 'backend',
    categoryLabel: 'Backend · REST APIs',
    summary:
      'A Java and Spring Boot backend supporting user authentication, job lifecycle endpoints, application status tracking, paginated search by company or title, and resume upload and download.',
    problemContext:
      'Hiring platforms depend on cleanly secured endpoints and predictable pagination across candidate and recruiter workflows. This API consolidates auth, CRUD operations, file handling, and persistence behind documented REST routes.',
    highlights: [
      'Developed a structured job portal backend using Java and Spring Boot.',
      'Implemented user registration, login, and JWT-based authentication.',
      'Created REST APIs for job management, job applications, and application status tracking.',
      'Implemented job search filtered by company and job title with pagination.',
      'Added resume upload and download functionality for candidate submissions.',
      'Used MySQL and Hibernate for database operations and Postman for API testing.',
    ],
    stack: ['Java', 'Spring Boot', 'Spring Security', 'JWT', 'Hibernate', 'MySQL', 'Postman'],
    architectureNotes: [
      {
        step: 'Auth & Guardrails',
        detail: 'JWT tokens secure protected job and application routes after registration and login verification.',
      },
      {
        step: 'Search & Documents',
        detail: 'Paginated queries filter roles by company and title while dedicated endpoints manage resume upload and retrieval.',
      },
      {
        step: 'Relational Storage',
        detail: 'Hibernate maps domain entities to MySQL tables with API behavior validated through Postman collections.',
      },
    ],
    links: [
      {
        label: 'GitHub Repository',
        href: 'https://github.com/Sakshee3725/job-portal-api',
        kind: 'github',
      },
      {
        label: 'API Documentation',
        href: 'https://documenter.getpostman.com/view/52428610/2sBYHUTzte',
        kind: 'docs',
      },
    ],
  },
  {
    id: 'shophub',
    index: '03',
    title: 'ShopHub',
    subtitle: 'E-Commerce Website & Spring Boot Backend',
    category: 'fullstack',
    categoryLabel: 'Full-Stack · E-Commerce',
    summary:
      'An e-commerce application powered by a Java and Spring Boot backend with RESTful store operations, Spring Security JWT access control, Spring Data JPA persistence, and Maven builds.',
    problemContext:
      'E-commerce backends must balance clean catalog and order endpoints with reliable access control and reproducible builds. ShopHub pairs a deployed web storefront with a modular Spring Boot service.',
    highlights: [
      'Developed a backend application for an e-commerce website using Java and Spring Boot.',
      'Implemented REST APIs to support core e-commerce operations.',
      'Used H2 database and Spring Data JPA for data storage and database operations.',
      'Implemented Spring Security and JWT-based authentication for user access control.',
      'Used Maven to manage project dependencies and reproducible builds.',
    ],
    stack: ['Java', 'Spring Boot', 'Spring Security', 'JWT', 'Spring Data JPA', 'H2 Database', 'Maven'],
    architectureNotes: [
      {
        step: 'REST Store Layer',
        detail: 'Dedicated Spring Boot controllers expose e-commerce operations for the deployed web application.',
      },
      {
        step: 'Access Control',
        detail: 'Spring Security with JWT verifies user identities before granting access to protected store actions.',
      },
      {
        step: 'JPA Persistence',
        detail: 'Spring Data JPA manages schema and repository queries over an H2 database, packaged with Maven.',
      },
    ],
    links: [
      {
        label: 'Live Demo',
        href: 'https://shophub-e-commerce-znom.onrender.com/',
        kind: 'live',
      },
      {
        label: 'GitHub Repository',
        href: 'https://github.com/Sakshee3725/ShopHub-E-Commerce',
        kind: 'github',
      },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    index: '01',
    role: 'MERN Stack Development Intern',
    company: 'Codec Technologies',
    period: 'Nov 2025 – Dec 2025',
    focus: 'Frontend Architecture · Input Security · Agile Delivery',
    highlights: [
      'Developed reusable React UI components translated directly from system design diagrams.',
      'Tested authentication flows and input validation to uncover security issues and invalid data handling.',
      'Participated in Agile sprints and structured code review sessions.',
      'Practiced debugging and managing application state cleanly across React views.',
    ],
    technologies: ['React.js', 'JavaScript', 'Authentication Testing', 'Input Validation', 'Agile'],
  },
  {
    index: '02',
    role: 'Full Stack Intern',
    company: 'SkillDzire Technologies',
    period: 'May 2025 – June 2025',
    focus: 'Java MVC · API Verification · Version Control',
    highlights: [
      'Worked with Java backend code structured around the Model–View–Controller (MVC) architecture.',
      'Created and executed test cases to verify data validation and record management.',
      'Performed functional and integration testing of backend APIs using Postman.',
      'Used Git and GitHub for branch-based version control and collaborative code management.',
    ],
    technologies: ['Java', 'MVC Architecture', 'Postman', 'Test Case Design', 'Git', 'GitHub'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    index: '01',
    category: 'Programming Languages',
    items: ['Java', 'C', 'JavaScript', 'SQL'],
  },
  {
    index: '02',
    category: 'Backend Development',
    items: ['Spring Boot', 'Hibernate', 'Spring Data JPA', 'REST APIs'],
  },
  {
    index: '03',
    category: 'Web Technologies',
    items: ['React.js', 'HTML', 'CSS'],
  },
  {
    index: '04',
    category: 'AI & Data Engineering',
    items: ['Gemini API', 'LangChain4j', 'AI-Assisted Schema Analysis', 'Apache Kafka', 'Flyway'],
  },
  {
    index: '05',
    category: 'Databases',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'H2 Database'],
  },
  {
    index: '06',
    category: 'Security & Testing',
    items: [
      'JWT Authentication',
      'Role-Based Access Control (RBAC)',
      'Input Validation',
      'API Testing with Postman',
      'Manual Testing',
      'Test Case Design',
      'Database Testing',
    ],
  },
  {
    index: '07',
    category: 'Tools & Platforms',
    items: ['Git', 'GitHub', 'Maven', 'Docker', 'Linux', 'Postman'],
  },
  {
    index: '08',
    category: 'Core Subjects',
    items: [
      'Object-Oriented Programming (OOP)',
      'Data Structures & Algorithms (DSA)',
      'DBMS',
      'Computer Networks',
      'Operating Systems',
    ],
  },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    index: '01',
    title: 'SIH 2024 Finalist',
    issuer: 'Smart India Hackathon',
    kind: 'Achievement',
    description: 'Reached the national finals of the Smart India Hackathon.',
    url: 'https://www.linkedin.com/posts/sakshi-pawar-417546348_sih2024-piet-activity-7327012236412043265-Z0Vp?utm_source=share&utm_medium=member_android&rcm=ACoAAFbu6tMB0MOyBI7uIxFMqLSUhF77Lw93kSE',
    linkLabel: 'View Highlight',
  },
  {
    index: '02',
    title: 'Academic Excellence',
    issuer: 'Annasaheb Dange College of Engineering & Technology',
    kind: 'Achievement',
    description: 'Ranked 1st (9.70 CGPA) in FY, 2nd (9.45 CGPA) in SY, maintaining 9.32 cumulative CGPA through TY.',
    url: 'https://drive.google.com/file/d/1hsmSnJdhXT_CAJvWe2mVpGjAhSQ43HOB/view?usp=drivesdk',
    linkLabel: 'View Record',
  },
  {
    index: '03',
    title: 'Oracle Cloud Infrastructure (OCI) Certified Associate',
    issuer: 'Oracle',
    kind: 'Certification',
    description: 'Official cloud infrastructure certification validating foundational OCI concepts and services.',
    url: 'https://catalog-education.oracle.com/ords/certview/sharebadge_m?id=BF3567CB22B2E64A44E00B9A74F978834C549DBC194A723D1531570D70796EAF',
    linkLabel: 'Verify Badge',
  },
  {
    index: '04',
    title: 'Oracle Certified Foundations Associate, Java',
    issuer: 'Oracle',
    kind: 'Certification',
    description: 'Validates core Java programming fundamentals and object-oriented programming concepts.',
    url: 'https://mylearn.oracle.com/ou/learning-path/oracle-java-foundations-training-and-assessment/152239',
    linkLabel: 'View Credential',
  },
  {
    index: '05',
    title: 'AWS Cloud Architecture Training',
    issuer: 'Amazon Web Services',
    kind: 'Certification',
    description: 'Completed official cloud architecture training covering scalable service fundamentals.',
    url: 'https://lnkd.in/p/dGVHYJQP',
    linkLabel: 'View Post',
  },
  {
    index: '06',
    title: 'NPTEL Certified — Cloud Computing',
    issuer: 'NPTEL',
    kind: 'Certification',
    description: 'Earned formal certification in Cloud Computing concepts and distributed architecture.',
    url: 'https://www.linkedin.com/posts/sakshi-pawar-417546348_cloudcomputing-activity-7331647836712820736-Ae67?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFbu6tMB0MOyBI7uIxFMqLSUhF77Lw93kSE',
    linkLabel: 'View Certificate',
  },
  {
    index: '07',
    title: 'HackerRank SQL Certification',
    issuer: 'HackerRank',
    kind: 'Certification',
    description: 'Certified proficiency in relational queries, joins, filtering, and database logic.',
    url: 'https://www.linkedin.com/posts/sakshi-pawar-417546348_sqlbasics-activity-7419006422832685057-o0lG?utm_source=share&utm_medium=member_desktop&rcm=ACoAAFbu6tMB0MOyBI7uIxFMqLSUhF77Lw93kSE',
    linkLabel: 'View Certificate',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.Tech. in Computer Science and Engineering',
    institution: 'Annasaheb Dange College of Engineering and Technology',
    score: '9.32 CGPA',
    note: 'Rank 1st in FY (9.70) · Rank 2nd in SY (9.45) · Through TY',
  },
  {
    degree: 'Higher Secondary Certificate (Class XII)',
    institution: 'Late G. R. Purohit Kanya Prashala',
    score: '77.83%',
    note: 'HSC Board Examination',
  },
  {
    degree: 'Secondary School Certificate (Class X)',
    institution: 'Rani Saraswatidevi Kanya Prashala',
    score: '93.80%',
    note: 'SSC Board Examination',
  },
];
