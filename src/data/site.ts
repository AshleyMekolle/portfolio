// Site-wide content, checked against the two current CVs.

export const site = {
  name: 'Mekolle Ashley',
  url: 'https://portfolio-zeta-nine-4lg1fq4hy0.vercel.app',
  email: 'mekolleashleyam@gmail.com',
  github: 'https://github.com/AshleyMekolle',
  linkedin: 'https://www.linkedin.com/in/mekolle-ashley-66136b256/',
}

export const cvs = [
  { label: 'Software Engineer CV', href: '/resumes/Mekolle_Ashley_CV_Software_Engineer.pdf' },
  { label: 'AI & Automation CV', href: '/resumes/Mekolle_Ashley_CV_AI_Automation_Engineer.pdf' },
]

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/projects' },
  { label: 'Education', href: '/education' },
  { label: 'Experience', href: '/experience' },
]

export interface Role {
  company: string
  role: string
  dates: string
  line: string
  stack: string[]
  location?: string
  points?: string[]
}

export const experience: Role[] = [
  {
    company: 'Nexora Dynamics',
    role: 'Software Developer',
    dates: 'Dec 2025 to Jul 2026',
    line: 'I built mobile features in Flutter and FlutterFlow and connected them to REST APIs and other services.',
    stack: ['Flutter', 'FlutterFlow', 'REST APIs'],
  },
  {
    company: 'Teksynapse.AI',
    role: 'Full-stack Developer Intern',
    dates: 'Sep 2025 to May 2026',
    line: 'I worked on backend features and REST APIs in Laravel and PHP, including integrations between business platforms.',
    stack: ['Laravel', 'PHP', 'REST APIs'],
  },
  {
    company: 'HNG Tech',
    role: 'No-Code Automation Engineer',
    dates: 'Oct 2025 to Dec 2025',
    line: 'I built n8n, Make and Zapier workflows that collect, move and report data through Airtable, Jotform and other APIs.',
    stack: ['n8n', 'Make', 'Zapier', 'Airtable'],
  },
  {
    company: 'Camsol Technologies',
    role: 'Frontend Development Intern',
    dates: 'Aug 2025 to Sep 2025',
    line: 'I built accessible, reusable interface components in Next.js and TypeScript.',
    stack: ['Next.js', 'TypeScript'],
  },
  {
    company: 'OpenTek Startup',
    role: 'Full Stack Intern',
    dates: 'Aug 2024 to Feb 2025',
    location: 'Remote',
    line: 'This is where my tech journey started. I joined as a second year Computer Engineering student, curious about how software really gets built outside the classroom. It was my first time building software with other developers and using Git and GitHub on real work, and it laid the ground for the development and automation work I did next.',
    points: [
      'Worked in an Agile team, joining code reviews, sprint planning and team discussions.',
      'Designed and built REST APIs for data integration and backend operations.',
      'Shared development tasks and deliverables with other developers, on both the frontend and the backend.',
      'Learned version control and collaborative workflows with Git and GitHub.',
    ],
    stack: [
      'React.js', 'Vue.js', 'Next.js', 'React Native', 'HTML', 'CSS', 'Tailwind CSS',
      'Laravel', 'Node.js', 'Express.js', 'Python', 'MySQL', 'Firebase', 'PostgreSQL',
      'REST APIs', 'Prisma', 'Git', 'GitHub', 'Teamwork', 'Communication',
    ],
  },
]

// From my public repositories, GitHub profile, CVs and internships.
export const toolGroups = [
  { name: 'Languages', tools: ['Python', 'TypeScript', 'JavaScript', 'PHP', 'SQL'] },
  {
    name: 'AI and machine learning',
    tools: ['LangChain', 'LangGraph', 'LangSmith', 'LLM APIs', 'RAG', 'XGBoost', 'SHAP', 'scikit-learn', 'TensorFlow.js', 'pandas', 'NumPy'],
  },
  { name: 'Automation and no-code', tools: ['n8n', 'Make', 'Zapier', 'Airtable', 'Jotform', 'Notion', 'Webhooks'] },
  { name: 'Backend', tools: ['Django', 'FastAPI', 'Laravel', 'Node.js', 'Express', 'Celery', 'REST APIs'] },
  { name: 'Web and mobile', tools: ['React', 'Next.js', 'Vue', 'Tailwind CSS', 'React Native', 'Expo', 'Flutter'] },
  { name: 'Data', tools: ['PostgreSQL', 'MySQL', 'Redis', 'Firebase', 'Supabase', 'pgvector', 'Prisma'] },
  { name: 'Developer tools', tools: ['Git', 'GitHub', 'GitHub Actions', 'Docker', 'Postman', 'XAMPP', 'Swagger', 'Vercel', 'Netlify'] },
]

// Each image is converted from the certificate file issued to me. `verify` is the issuer's own page.
export const certificates = [
  {
    name: 'n8n Essentials: Your First Workflows (N8N101)',
    issuer: 'n8n',
    category: 'Workflow Automation',
    image: '/certificates/n8n-n8n101.png',
    verify: 'https://learn.n8n.io/certificates/905c00addb2a48509d670fa074a3e7a5',
  },
  {
    name: 'n8n Integrations: APIs & Connected Workflows (N8N102)',
    issuer: 'n8n',
    category: 'Workflow Automation',
    image: '/certificates/n8n-n8n102.png',
    verify: 'https://learn.n8n.io/certificates/2a9cdd0c848f43b8a4854d24876bf44f',
  },
  {
    name: 'n8n In Practice: AI, Testing & Best Practices (N8N103)',
    issuer: 'n8n',
    category: 'Workflow Automation',
    image: '/certificates/n8n-n8n103.png',
    verify: 'https://learn.n8n.io/certificates/e6e56f863af44c9f92e1578c581fcd9a',
  },
  {
    name: 'HNG Internship Certificate (Finalist)',
    issuer: 'HNG',
    category: 'Software Engineering / Technology',
    image: '/certificates/hng-finalist.png',
  },
  {
    name: 'TekSynapse.AI Internship Certificate',
    issuer: 'TekSynapse.AI',
    category: 'Software Engineering / Technology',
    image: '/certificates/teksynapse-internship.png',
  },
]
