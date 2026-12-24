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

export const experience = [
  {
    company: 'Nexora Dynamics',
    role: 'Software Developer',
    dates: 'Dec 2025 to Jul 2026',
    line: 'I built mobile features in Flutter and FlutterFlow and connected them to REST APIs and other services.',
    stack: ['Flutter', 'FlutterFlow', 'REST APIs'],
  },
  {
    company: 'Teksynapse.AI',
    role: 'Software Engineering Intern',
    dates: 'Sep 2025 to Mar 2026',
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
]

export const tools = [
  'Python', 'TypeScript', 'React', 'Next.js', 'Django', 'FastAPI',
  'Laravel', 'Flutter', 'PostgreSQL', 'n8n', 'Make', 'LLM APIs',
]
