import { Skill, Project, Experience, } from '../types';
import espo from '../assests/espo.png'
import tracker from '../assests/tracker.png'
import cc from '../assests/cc.png'
import benefits from '../assests/benefits.png'
import exam from '../assests/exam.png'
import sat from '../assests/sat.png'

export const skills: Skill[] = [
  { name: 'Python', level: 92, category: 'Languages' },
  { name: 'Java', level: 88, category: 'Languages' },
  { name: 'TypeScript', level: 85, category: 'Languages' },

  { name: 'Django & DRF', level: 90, category: 'Backend Frameworks' },
  { name: 'FastAPI', level: 88, category: 'Backend Frameworks' },
  { name: 'Flask', level: 85, category: 'Backend Frameworks' },
  { name: 'Spring Boot', level: 85, category: 'Backend Frameworks' },
  { name: 'Express.js', level: 80, category: 'Backend Frameworks' },

  { name: 'PostgreSQL', level: 90, category: 'Databases' },
  { name: 'MongoDB', level: 75, category: 'Databases' },
  { name: 'Redis', level: 80, category: 'Databases' },

  { name: 'AWS (EC2, S3, RDS)', level: 82, category: 'CI/CD & Cloud' },
  { name: 'GitHub Actions', level: 85, category: 'CI/CD & Cloud' },
  { name: 'Azure DevOps', level: 80, category: 'CI/CD & Cloud' },

  { name: 'Docker', level: 90, category: 'DevOps/Tools' },
  { name: 'Terraform', level: 90, category: 'DevOps/Tools' },
  { name: 'NGINX', level: 75, category: 'DevOps/Tools' },
  { name: 'Postman', level: 90, category: 'DevOps/Tools' },
  { name: 'OpenAPI/Swagger', level: 88, category: 'DevOps/Tools' },
];




export const achievements = [
  {
    id: '1',
    title: 'Team Player Award',
    year: '2023',
    description: 'Acknowledged for effective collaboration and leadership in cross-functional teams.',
    icon: '🤝',
    type: 'recognition'
  },
  {
    id: '2',
    title: 'Star of the Quarter',
    year: '2024',
    description: 'Recognized for outstanding delivery and innovation in project execution.',
    icon: '🏅',
    type: 'award'
  },
  {
    id: '3',
    title: 'Hackathon Winner – First Place',
    year: '2025',
    description: 'Secured first place in a month-long internal hackathon by building an innovative solution as part of a collaborative team effort.',
    icon: '🎉',
    type: 'achievement'
  }
];

export const projects: Project[] = [
  {
    id: '1',
    title: 'Payment Orchestrator Service',
    description:
      'Designed a PCI-conscious payment orchestration backend handling Stripe and Razorpay providers with idempotency keys, retry policies, and dead-letter queues. Exposed versioned REST APIs, implemented signature verification webhooks, and ensured exactly-once semantics with outbox pattern.',
    image: cc,
    tech: ['FastAPI', 'PostgreSQL', 'Redis', 'Celery', 'Stripe', 'Docker', 'GitHub Actions'],
    github: '',
    live: '',
    featured: true,
  },
  {
    id: '2',
    title: 'Project Tracker',
    description:
      'Built a backend system using Spring Boot and MyBatis to manage and track project timelines and sprint performance. Implemented RBAC, audit logging, pagination, and optimized data access with CTEs and composite indexes. Deployed via Azure pipelines with blue/green strategy.',
    image: tracker,
    tech: ['Java', 'Spring Boot', 'MyBatis', 'PostgreSQL', 'Azure DevOps'],
    github: '',
    live: '',
    featured: true,
  },
  {
    id: '3',
    title: 'ESPO – Organizational Sports Platform',
    description:
      'Built an engaging internal sports tournament application with animated leaderboards, role-based access control, and intuitive user flows. Used React with Context API for dynamic UIs and Spring Boot for backend services. Developed configurable admin tools and integrated Framer Motion for visually appealing player challenges and finale dashboards.',
    image: espo,
    tech: ['Spring Boot', 'Spring JPA', 'RBAC', 'JWT', 'PostgreSQL'],
    github: '',
    live: '',
    featured: true,
  },
  {
    id: '4',
    title: 'Benefits Portal',
    description:
      'Engineered secure RESTful APIs with SQLAlchemy and Alembic for schema versioning. Implemented S3-like file storage adapters, report generation jobs, role-based access controls, and environment-based configuration. Hardened endpoints with input validation and consistent error handling.',
    image: benefits,
    tech: ['Python', 'Flask', 'SQLAlchemy', 'Alembic', 'S3', 'JWT'],
    github: '',
    live: '',
    featured: true,
  },
  {
    id: '5',
    title: 'SAT Platform Backend & API Services',
    description:
      'Designed and developed robust backend services using Django to support an AI-powered SAT preparation platform. Built secure, scalable RESTful APIs for student assessments, reports, feedback mechanisms, and user roles. Implemented dynamic filtering and aggregation logic for performance insights. Ensured seamless integration with frontend via clean API contracts and maintained modular code structure for reusability and scalability.',
    image: sat,
    tech: ['Django', 'DRF', 'PostgreSQL', 'AWS', 'Docker', 'GitHub Actions'],
    github: '',
    live: '',
    featured: true,
  },
  {
    id: '6',
    title: 'StaffX Backend API',
    description:
      'Designed and implemented a production-ready REST API for staff and HR operations using FastAPI. Built a clean modular routing structure with Pydantic models for strict validation, SQLAlchemy ORM for data access, and Alembic-managed schema migrations. Integrated JWT-based auth, environment-driven configuration, and CORS for secure cross-origin access. Delivered versioned endpoints, consistent error handling, and deployment-ready Uvicorn config.',
    image: tracker, // replace with your asset import/name
    tech: ['Python', 'FastAPI', 'SQLAlchemy', 'Alembic', 'Pydantic', 'PostgreSQL', 'JWT', 'Uvicorn'],
    github: '', // add your repo URL
    live: '',   // add API docs or deployment URL if available
    featured: true,
  }
];

export const experiences: Experience[] = [
  {
    id: '1',
    role: 'Backend Software Engineer',
    company: 'Cognine Technologies',
    period: '2023 - Present',
    description:
      'Backend engineer building reliable APIs and services with Python/Java, driving performance, security, and scalability across data-intensive systems.',
    achievements: [
      'Designed and shipped REST APIs with clear contracts, pagination, and structured errors.',
      'Improved P95 latency by 35% with SQL query tuning, indexes, and Redis caching.',
      'Introduced request tracing and metrics dashboards (Prometheus/Grafana) to cut MTTR.',
      'Implemented RBAC and JWT-based auth; led secret rotation and config hardening.',
      'Automated CI/CD with GitHub Actions and Azure pipelines; added database migrations gates.',
      'Championed code quality with unit/integration tests and contract tests for critical endpoints.',
    ],
  },
  {
    id: '2',
    role: 'Associate Software Engineer',
    company: 'Cognine Technologies',
    period: '2022 - 2023',
    description:
      'Focused on server-side development and API integrations while learning systems design fundamentals.',
    achievements: [
      'Built REST endpoints and data models with Flask/Django; wrote migration scripts.',
      'Added background workers for emails and report generation using Celery/RQ.',
      'Hardened input validation with Pydantic/DRF serializers and added API rate limits.',
      'Authored onboarding docs and API specs (OpenAPI) to streamline collaboration.',
    ],
  },
]

export const pocs = [
  {
    id: 'poc1',
    title: 'SmartMail - AI Email Automation (Backend)',
    description: 'Built backend services with FastAPI to classify, route, and auto-reply to emails using domain-aware RAG. Implemented vector store, background workers, and audit logs. Delivered secure webhook ingestion and retry policies.',
    tech: ['FastAPI', 'LangChain', 'PostgreSQL', 'Celery', 'OpenAI/GRoq'],
  },
  {
    id: 'poc2',
    title: 'Athena Health Integration Service',
    description:
      'Backend integration service demonstrating secure OAuth flows, data sync jobs, conflict resolution strategies, and rate-limit aware retries when interacting with Athena Health APIs. Includes sandbox data mappers and observability hooks.',
    tech: ['Flask', 'OAuth2', 'Athena API', 'RQ/Celery', 'PostgreSQL'],
  },
  {
    id: 'poc3',
    title: 'Healthcare Data Aggregation API',
    description:
      'Service to aggregate EHR data across providers, normalize payloads to FHIR-like schemas, and expose patient-centric read models. Added bulk ingestion and backfill jobs with monitoring.',
    tech: ['Django', 'DRF', 'PostgreSQL', 'FHIR (customized)'],
  },
  {
    id: 'poc4',
    title: 'Train Schedule API',
    description:
      'Learning-focused backend POC exposing train schedules and station search with JWT auth and rate limiting. Designed pagination, caching, and E2E tests against a seeded Mongo database.',
    tech: ['Express.js', 'MongoDB', 'JWT Auth', 'Jest'],
  }
];