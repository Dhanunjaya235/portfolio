import { Skill, Project, Experience, } from '../types';
import espo from '../assests/espo.png'
import tracker from '../assests/tracker.png'
import cc from '../assests/cc.png'
import benefits from '../assests/benefits.png'
import exam from '../assests/exam.png'

export const skills: Skill[] = [
  { name: 'TypeScript', level: 95, category: 'Languages' },
  { name: 'JavaScript', level: 95, category: 'Languages' },
  { name: 'HTML5', level: 90, category: 'Languages' },
  { name: 'CSS3', level: 90, category: 'Languages' },

  { name: 'React', level: 95, category: 'Frontend Frameworks' },
  { name: 'Next.js', level: 90, category: 'Frontend Frameworks' },
  { name: 'Redux', level: 90, category: 'Frontend Frameworks' },
  { name: 'Angular', level: 80, category: 'Frontend Frameworks' },

  { name: 'Tailwind CSS', level: 90, category: 'Styling & Design' },
  { name: 'Material UI', level: 85, category: 'Styling & Design' },
  { name: 'Styled Components', level: 80, category: 'Styling & Design' },
  { name: 'Sass/SCSS', level: 85, category: 'Styling & Design' },
  { name: 'Framer Motion', level: 85, category: 'Styling & Design' },

  { name: 'Jest', level: 85, category: 'Testing & Tools' },
  { name: 'React Testing Library', level: 80, category: 'Testing & Tools' },
  { name: 'Cypress', level: 75, category: 'Testing & Tools' },
  { name: 'Storybook', level: 80, category: 'Testing & Tools' },

  { name: 'Vercel', level: 90, category: 'Deployment & Cloud' },
  { name: 'AWS Amplify', level: 80, category: 'Deployment & Cloud' },
  { name: 'GitHub Actions', level: 80, category: 'Deployment & Cloud' },
  { name: 'Azure CI/CD', level: 80, category: 'Deployment & Cloud' },

  { name: 'Git', level: 90, category: 'Development Tools' },
  { name: 'Figma', level: 85, category: 'Development Tools' },
  { name: 'Axure', level: 85, category: 'Development Tools' },
  { name: 'Webpack', level: 80, category: 'Development Tools' },
  { name: 'Vite', level: 85, category: 'Development Tools' },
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
    title: 'Common Components With React',
    description:
      'Developed a scalable React-based component library for 13+ cross-functional teams, enabling consistent UI, faster development cycles, and seamless integration across projects. Leveraged Material UI, React Context, and ensured test coverage with Jest. Automated builds and deployments via Jenkins.',
    image: cc,
    tech: ['React', 'React Context', 'Jest', 'Material UI', 'Jenkins', 'Figma'],
    github: '',
    live: '',
    featured: true,
  },
  {
    id: '2',
    title: 'ESPO – Organizational Sports Platform',
    description:
      'Built an engaging internal sports tournament application with animated leaderboards, role-based access control, and intuitive user flows. Used React with Context API for dynamic UIs and integrated Framer Motion for visually appealing player challenges and finale dashboards. Focused on creating smooth animations and responsive design for optimal user experience.',
    image: espo,
    tech: ['React', 'Context API', 'Framer Motion', 'Tailwind CSS', 'Responsive Design'],
    github: '',
    live: '',
    featured: true,
  },
  {
    id: '3',
    title: 'AI-Powered SAT Prep Platform',
    description:
      'Developed a personalized SAT exam preparation platform with AI-driven features using React. Created intuitive admin tools for managing student reports and question feedback. Integrated Stripe for payments and implemented dynamic visualizations like donut and pie charts for progress tracking. Used AWS Amplify and Cognito for secure authentication, and customized Amplify components to match branding. Leveraged Redux Toolkit for optimized state and API data management.',
    image: exam,
    tech: [
      'React',
      'Redux Toolkit',
      'Tailwind CSS',
      'Stripe',
      'AWS Amplify',
      'AWS Cognito',
      'Framer Motion'
    ],
    github: '',
    live: '',
    featured: true,
  },
  {
    id: '4',
    title: 'StaffX - Enterprise Staffing Management Platform',
    description:
      'Built a comprehensive enterprise-grade staffing and recruitment management platform using React and TypeScript. Implemented role-based access control for Admin, Sales Manager, Account Manager, and Recruiter roles. Developed modules for client, vendor, job, and candidate management with advanced filtering. Created a document management system supporting PDF, DOCX, Excel with in-browser previews and drag-and-drop uploads. Leveraged Redux Toolkit for state management, React Hook Form with Yup for form validation, and Tailwind CSS for responsive, mobile-first design. Ensured optimized performance, accessibility, and secure file handling.',
    image: tracker,
    tech: [
      'React',
      'TypeScript',
      'Redux Toolkit',
      'Tailwind CSS',
      'React Hook Form',
      'Yup',
      'PDF.js',
      'Mammoth.js',
      'Axios',
      'Vite'
    ],
    github: '',
    live: '',
    featured: true
  },
  {
    id: '5',
    title: 'Benefits Portal Frontend',
    description:
      'Developed the frontend of an employee benefits platform using React and Context API. Implemented the PF module and reusable UI components to ensure consistent user experience. Built responsive forms with validation, interactive dashboards, and seamless data visualization. Focused on creating intuitive user flows and accessible interfaces for complex benefit management workflows.',
    image: benefits,
    tech: ['React', 'Context API', 'Material UI', 'Responsive Design', 'Form Validation'],
    github: '',
    live: '',
    featured: true,
  }
];

export const experiences: Experience[] = [
  {
    id: '1',
    role: 'Frontend Developer',
    company: 'Cognine Technologies',
    period: '2023 - Present',
    description:
      'Frontend engineer specializing in React applications and user interface development, actively contributing to design systems and frontend architecture initiatives.',
    achievements: [
      'Recognized with "Star of the Quarter" award for delivering exceptional frontend solutions and innovative UI implementations.',
      'Awarded 1st place in organization-wide hackathon for leading the design and development of an AI-powered frontend application with advanced animations.',
      'Built robust, reusable React component libraries and optimized user interfaces across multiple business domains.',
      'Collaborated with designers and UX teams to ensure pixel-perfect implementation and consistent user experience.',
      'Wrote clean, maintainable frontend code following industry best practices to ensure long-term scalability and performance.',
      'Proactively explored new frontend frameworks and tools like Framer Motion, Next.js, and modern CSS techniques to enhance user experiences.',
      'Documented component architecture, design patterns, and frontend workflows to improve team onboarding and project continuity.',
      'Specialized in React, TypeScript, Redux, and modern frontend technologies to deliver high-quality user interfaces.'
    ],
  },
  {
    id: '2',
    role: 'Associate Frontend Developer',
    company: 'Cognine Technologies',
    period: '2022 - 2023',
    description:
      'Focused on frontend development and UI/UX growth while supporting key projects with hands-on contributions to user interface development.',
    achievements: [
      'Received "Team Player Award" for active collaboration, peer support, and knowledge sharing in frontend development.',
      'Worked closely with senior developers and designers to gather and clarify UI/UX requirements, ensuring aligned frontend delivery.',
      'Implemented responsive frontend features and built interactive user interfaces using React, Material UI, and modern CSS.',
      'Improved application user experience by identifying and resolving frontend bugs and performance issues.',
      'Delivered clean, well-structured frontend code aligned with internal coding standards and design system guidelines.',
      'Created internal documentation and user guides for frontend components to support team onboarding and training.',
      'Adapted quickly to evolving frontend technologies and applied learning to improve UI performance and user experience quality.'
    ],
  },
]

export const pocs = [
  {
    id: 'poc1',
    title: 'SmartMail - AI Email Automation UI',
    description: 'Developed a React-based frontend prototype for an AI email automation system during an internal hackathon. Built an intuitive dashboard with real-time email processing visualization, interactive chat interface, and responsive design. Integrated smooth animations and modern UI components to showcase AI capabilities.',
    tech: ['React', 'Tailwind CSS', 'Framer Motion', 'Chart.js', 'Responsive Design'],
  },
  {
    id: 'poc2',
    title: 'Athena Health Integration UI Demo',
    description:
      'A React-based prototype built for a prospect demo to showcase real-time interaction with Athena Health APIs. The app features dynamic UI loaders, polished workflows, and smooth data visualization to fetch, display, and sync healthcare data. Focused on creating an intuitive user experience with responsive design.',
    tech: ['React', 'Material UI', 'Axios', 'Responsive Design', 'Data Visualization'],
  },
  {
    id: 'poc3',
    title: 'Healthcare Platform UI/UX Prototype',
    description:
      'Collaboratively designed an end-to-end UI/UX prototype using Axure for a healthcare client. The interactive prototype covered complete feature flows including patient onboarding, appointment scheduling, and health record access. Focused on user experience design and interface prototyping.',
    tech: ['Axure RP', 'Healthcare UX', 'Prototyping', 'User Flow Mapping', 'UI Design'],
  },
  {
    id: 'poc4',
    title: 'Train Schedule App Frontend',
    description:
      'A learning-focused POC to replicate core features of the "Where is My Train" app frontend. Built a cross-platform mobile interface using React Native with train schedules, station search, and user authentication flows. Focused on creating smooth animations and intuitive navigation.',
    tech: ['React Native', 'Navigation', 'Responsive Design', 'Mobile UI', 'Animations'],
  }
];