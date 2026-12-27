// Project content, checked against each repository, its evaluation files or the live deployment.

export type CategoryId = 'ai' | 'automation' | 'software' | 'ml' | 'archive'

export type Evidence =
  | { type: 'image'; src: string; w: number; h: number; alt: string; caption: string }
  | { type: 'table'; title: string; headers: string[]; rows: string[][] }

export type DiagramNode = {
  id: string
  label: string
  sub?: string
  col: number
  row: number
  kind?: 'source' | 'process' | 'ai' | 'store' | 'out' | 'ui' | 'aux'
}
export type DiagramEdge = { from: string; to: string; label?: string; dashed?: boolean }

export interface CaseStudy {
  slug: string
  name: string
  tagline: string
  status: string
  tech: string[]
  links: { label: string; href: string }[]
  shot?: { src: string; alt: string }
  problem: string
  built: string[]
  architecture: { nodes: DiagramNode[]; edges: DiagramEdge[]; caption: string }
  decisions: { title: string; body: string }[]
  proof: Evidence[]
  next: string[]
}

const GH = 'https://github.com/AshleyMekolle'

const repopilot: CaseStudy = {
  slug: 'repopilot',
  name: 'RepoPilot',
  tagline: 'Labels new GitHub issues with AI and sends build failures to Telegram.',
  status: 'MVP',
  tech: ['n8n', 'Groq', 'GitHub API', 'Telegram'],
  links: [{ label: 'Code', href: `${GH}/RepoPilot` }],
  shot: { src: '/shots/repopilot.jpg', alt: 'The RepoPilot intake workflow in the n8n editor' },
  problem: 'Sorting new issues by hand and noticing when a build breaks is repetitive work that is easy to put off.',
  built: [
    'Six n8n workflows that receive signed GitHub webhooks and route each event.',
    'AI triage that gives every issue a category, a priority and labels.',
    'Telegram alerts that are retried until they arrive, with one workflow that reports errors.',
  ],
  architecture: {
    nodes: [
      { id: 'gh', label: 'GitHub', sub: 'signed webhook', col: 0, row: 1, kind: 'source' },
      { id: 'rp01', label: 'RP-01 Intake & Router', sub: 'verify HMAC · normalise · route', col: 1, row: 1, kind: 'process' },
      { id: 'rp02', label: 'RP-02 Issue Triage', sub: 'gpt-oss-120b on Groq', col: 2, row: 0, kind: 'ai' },
      { id: 'rp03', label: 'RP-03 CI Failure Handler', sub: 'upsert by run ID', col: 2, row: 2, kind: 'process' },
      { id: 'api', label: 'GitHub REST API', sub: 'apply labels', col: 3, row: 0, kind: 'out' },
      { id: 'rp05', label: 'RP-05 Notification Service', sub: 'format · send · mark status', col: 3, row: 1, kind: 'process' },
      { id: 'tg', label: 'Telegram', sub: 'alerts', col: 4, row: 1, kind: 'out' },
      { id: 'dt', label: 'RepoPilot_Events', sub: 'Data Table', col: 3, row: 3, kind: 'store' },
      { id: 'rp04', label: 'RP-04 Reconciliation', sub: 'every 15 min', col: 4, row: 3, kind: 'process' },
      { id: 'err', label: 'RP-ERR Error Handler', sub: 'error workflow for all', col: 2, row: 3, kind: 'aux' },
    ],
    edges: [
      { from: 'gh', to: 'rp01' },
      { from: 'rp01', to: 'rp02', label: 'issues' },
      { from: 'rp01', to: 'rp03', label: 'failed run' },
      { from: 'rp02', to: 'api', label: 'labels' },
      { from: 'rp02', to: 'rp05' },
      { from: 'rp03', to: 'dt', label: 'pending' },
      { from: 'rp03', to: 'rp05' },
      { from: 'rp05', to: 'tg' },
      { from: 'rp05', to: 'dt', label: 'sent / pending' },
      { from: 'rp04', to: 'dt', label: 'read pending' },
      { from: 'rp04', to: 'rp05', label: 're-send' },
      { from: 'err', to: 'rp05', dashed: true, label: 'failure alerts' },
    ],
    caption: 'Solid lines are data flow. The dashed line is the error path.',
  },
  decisions: [
    { title: 'Check every webhook', body: 'Unsigned or altered requests are rejected before anything else runs.' },
    { title: 'Let the model say it isn’t sure', body: 'Unclear issues are marked needs review instead of being guessed.' },
    { title: 'Never lose an alert', body: 'A failed message stays pending and is sent again every 15 minutes.' },
  ],
  proof: [
    { type: 'table', title: 'Tested on 20 labelled issues', headers: ['Measure', 'Result'], rows: [['Category accuracy', '100%'], ['Priority accuracy', '95%']] },
    { type: 'image', src: '/work/repopilot/telegram-alert.png', w: 819, h: 655, alt: 'RepoPilot alerts in Telegram', caption: 'Real alerts in Telegram.' },
  ],
  next: ['The one miss was a data loss bug rated medium, so the priority rule needs tightening.', '20 issues is a small test set and I want to grow it.'],
}

const mboko: CaseStudy = {
  slug: 'mboko-knowledge-assistant',
  name: 'Mboko Assistant',
  tagline: 'Answers questions from company documents, and says so when it doesn’t know.',
  status: 'MVP',
  tech: ['Next.js', 'n8n', 'Supabase pgvector', 'Cohere', 'Groq'],
  links: [
    { label: 'Live demo', href: 'https://mboko-knowledge-assistant.vercel.app' },
    { label: 'Code', href: `${GH}/mboko-knowledge-assistant` },
  ],
  shot: { src: '/shots/mboko.jpg', alt: 'The Mboko Knowledge Assistant chat page' },
  problem: 'Answers hide inside policy documents, and a general chatbot will happily make one up. The company here is fictional, built so I could test against real looking documents.',
  built: [
    '20 linked policy documents, embedded into a vector database.',
    'A chat page that finds the five closest passages and answers only from them.',
    'A fixed reply when the documents do not contain the answer.',
  ],
  architecture: {
    nodes: [
      { id: 'docs', label: 'Knowledge base', sub: '20 Markdown docs · GitHub', col: 0, row: 0, kind: 'source' },
      { id: 'ing', label: 'n8n ingestion', sub: 'list · fetch · extract · chunk', col: 1, row: 0, kind: 'process' },
      { id: 'cohere', label: 'Cohere embeddings', sub: 'embed-multilingual-v3.0 · 1,024-d', col: 2, row: 0, kind: 'ai' },
      { id: 'pg', label: 'Supabase pgvector', sub: 'table: documents', col: 3, row: 1, kind: 'store' },
      { id: 'ui', label: 'Next.js chat UI', sub: 'Vercel', col: 0, row: 2, kind: 'ui' },
      { id: 'api', label: '/api/chat route', sub: 'validate · proxy · timeout', col: 1, row: 2, kind: 'process' },
      { id: 'chat', label: 'n8n chat workflow', sub: 'embed question · retrieve top 5', col: 2, row: 2, kind: 'process' },
      { id: 'llm', label: 'Groq LLM', sub: 'gpt-oss-20b · grounded prompt', col: 3, row: 2, kind: 'ai' },
    ],
    edges: [
      { from: 'docs', to: 'ing' },
      { from: 'ing', to: 'cohere', label: 'text' },
      { from: 'cohere', to: 'pg', label: 'vectors' },
      { from: 'ui', to: 'api', label: 'question' },
      { from: 'api', to: 'chat', label: 'webhook' },
      { from: 'chat', to: 'pg', label: 'top-5 search' },
      { from: 'chat', to: 'llm', label: 'question + passages' },
    ],
    caption: 'Top: loading the documents. Bottom: answering a question.',
  },
  decisions: [
    { title: 'French and English', body: 'I used multilingual embeddings because the company works in both.' },
    { title: 'Keep the webhook private', body: 'The browser talks to my own API route, which checks the input first.' },
  ],
  proof: [
    { type: 'image', src: '/work/mboko/workflow-retrieval.png', w: 1113, h: 388, alt: 'The n8n retrieval workflow', caption: 'The workflow that finds passages and writes the answer.' },
  ],
  next: ['Show which document each answer came from.', 'Run the 47 question test set I wrote and publish the scores.'],
}

const noura: CaseStudy = {
  slug: 'noura',
  name: 'Noura',
  tagline: 'A maternal health app that explains its risk results.',
  status: 'In development, not clinically validated',
  tech: ['XGBoost', 'SHAP', 'FastAPI', 'Django', 'React', 'React Native'],
  links: [
    { label: 'Live demo', href: 'https://noura-ten.vercel.app' },
    { label: 'Code', href: `${GH}/noura` },
  ],
  shot: { src: '/shots/noura.jpg', alt: 'The Noura sign in page for health workers and administrators' },
  problem: 'Pregnant women benefit from understanding their risk, and health workers from seeing who needs attention first. This is my degree capstone and it is not a diagnostic tool.',
  built: [
    'A model trained on the DHS Cameroon 2018 survey that returns low, medium or high risk with the top three reasons.',
    'A Django API with sign in, roles, community, articles and clinics.',
    'A mobile app for women in English and French, and a web dashboard for health workers.',
  ],
  architecture: {
    nodes: [
      { id: 'mob', label: 'Mobile app', sub: 'React Native · patients', col: 0, row: 0, kind: 'ui' },
      { id: 'web', label: 'Web dashboard', sub: 'React + TS · health workers, admins', col: 0, row: 2, kind: 'ui' },
      { id: 'dj', label: 'Django REST API', sub: 'JWT · role-based access · services/repositories', col: 1, row: 1, kind: 'process' },
      { id: 'ml', label: 'ML service', sub: 'FastAPI · XGBoost + SHAP', col: 2, row: 0, kind: 'ai' },
      { id: 'fb', label: 'Rule-based fallback', sub: 'used if ML unavailable', col: 2, row: 1, kind: 'aux' },
      { id: 'pg', label: 'PostgreSQL', sub: 'users, assessments, community', col: 2, row: 2, kind: 'store' },
      { id: 'rd', label: 'Redis + Celery', sub: 'cache · broker · async tasks', col: 3, row: 2, kind: 'store' },
    ],
    edges: [
      { from: 'mob', to: 'dj', label: 'HTTPS · JWT' },
      { from: 'web', to: 'dj', label: 'HTTPS · JWT' },
      { from: 'dj', to: 'ml', label: 'POST /predict (10 s)' },
      { from: 'dj', to: 'fb', dashed: true, label: 'on failure' },
      { from: 'dj', to: 'pg' },
      { from: 'dj', to: 'rd' },
    ],
    caption: 'The dashed line is the fallback when the model is unavailable.',
  },
  decisions: [
    { title: 'Explain every result', body: 'Each prediction shows what pushed it up or down.' },
    { title: 'Keep working when the model is down', body: 'The API falls back to simple rules after ten seconds.' },
    { title: 'Protect identity', body: 'Login details and health details are stored apart. The community only sees an alias.' },
  ],
  proof: [
    { type: 'table', title: 'On 1,293 held out records', headers: ['Measure', 'Result'], rows: [['Overall accuracy', '63%'], ['High risk recall', '81%'], ['Medium risk recall', '38%']] },
  ],
  next: ['The risk labels come from rules, not clinical outcomes, so it needs expert review before real use.', 'Medium risk recall has to improve.'],
}

const orders: CaseStudy = {
  slug: 'automated-order-management',
  name: 'Order Management',
  tagline: 'Takes orders from a form, tracks stock and sends the emails automatically.',
  status: 'Deployed',
  tech: ['Make', 'Airtable', 'Jotform'],
  links: [
    { label: 'Live workflow', href: 'https://us2.make.com/public/shared-scenario/IZ5i0G4m43B/enhanced-optimized-automated-order-man' },
    { label: 'Dashboard', href: 'https://airtable.com/appxqNwa54nRskl01/pagDjSdKGVPwoZzXJ' },
  ],
  shot: { src: '/shots/orders.jpg', alt: 'The order management scenario on Make' },
  problem: 'Copying orders into a sheet, checking stock and chasing payments by hand lets things slip.',
  built: [
    'Orders collected in Jotform and filed into Airtable by Make.',
    'Emails for confirmations, low stock, payment reminders, admin follow ups and loyalty.',
    'An Airtable dashboard for orders, stock and revenue.',
  ],
  architecture: {
    nodes: [
      { id: 'form', label: 'Jotform', sub: 'order intake + validation', col: 0, row: 1, kind: 'source' },
      { id: 'make', label: 'Make scenarios', sub: 'integration & logic', col: 1, row: 1, kind: 'process' },
      { id: 'at', label: 'Airtable', sub: 'orders · customers · inventory', col: 2, row: 1, kind: 'store' },
      { id: 'mail', label: 'Automated emails', sub: 'confirmation · low stock · payment reminder · admin follow-up · loyalty', col: 2, row: 0, kind: 'out' },
      { id: 'dash', label: 'Airtable dashboard', sub: 'orders · stock · revenue', col: 3, row: 1, kind: 'ui' },
    ],
    edges: [
      { from: 'form', to: 'make', label: 'new submission' },
      { from: 'make', to: 'at', label: 'create / update records' },
      { from: 'make', to: 'mail', label: 'triggers' },
      { from: 'at', to: 'dash' },
    ],
    caption: 'How an order moves from the form to the emails and dashboard.',
  },
  decisions: [
    { title: 'One source of truth', body: 'Every automation and the dashboard read the same Airtable records.' },
    { title: 'Low code on purpose', body: 'It proves the process quickly and anyone can inspect the public scenario.' },
  ],
  proof: [],
  next: ['Add error handling and run logs to the scenario.'],
}

const creators: CaseStudy = {
  slug: 'creator-intelligence-system',
  name: 'Creator Intelligence System',
  tagline: 'Pulls creator profiles from YouTube and X into one Airtable database.',
  status: 'Deployed',
  tech: ['Make', 'Airtable'],
  links: [
    { label: 'Dashboard', href: 'https://airtable.com/appNVy0oVwZJ4F6RU/pagN3G1iNuJE98uZE' },
    { label: 'YouTube scenario', href: 'https://us2.make.com/public/shared-scenario/qMMGAvBIiBW/extract-you-tube' },
    { label: 'X scenario', href: 'https://us2.make.com/public/shared-scenario/wIgzGiCJumb/extract-x-formerly-twitter' },
  ],
  problem: 'Comparing creators across platforms by hand is slow and inconsistent.',
  built: [
    'One Make scenario each for YouTube and X.',
    'Cleaning steps that give both sources the same shape.',
    'An Airtable database with dashboards for engagement, niche and growth.',
  ],
  architecture: {
    nodes: [
      { id: 'yt', label: 'YouTube', sub: 'creator data', col: 0, row: 0, kind: 'source' },
      { id: 'x', label: 'X (Twitter)', sub: 'creator data', col: 0, row: 2, kind: 'source' },
      { id: 'm1', label: 'Make: YouTube scenario', sub: 'extract · enrich · normalise', col: 1, row: 0, kind: 'process' },
      { id: 'm2', label: 'Make: X scenario', sub: 'extract · enrich · normalise', col: 1, row: 2, kind: 'process' },
      { id: 'db', label: 'Airtable creator database', sub: 'one structure for both sources', col: 2, row: 1, kind: 'store' },
      { id: 'dash', label: 'Analytics dashboard', sub: 'engagement · niches · growth', col: 3, row: 1, kind: 'ui' },
    ],
    edges: [
      { from: 'yt', to: 'm1' },
      { from: 'x', to: 'm2' },
      { from: 'm1', to: 'db', label: 'records' },
      { from: 'm2', to: 'db', label: 'records' },
      { from: 'db', to: 'dash' },
    ],
    caption: 'One scenario per platform, one shared database.',
  },
  decisions: [{ title: 'Clean before storing', body: 'The dashboard then compares like with like.' }],
  proof: [],
  next: ['Document the fields and how often it runs, and add error handling.'],
}

const memo: CaseStudy = {
  slug: 'memo-file-sharing',
  name: 'MEMO File Sharing',
  tagline: 'A desktop app that shares files between computers on the same network.',
  status: 'Prototype',
  tech: ['Python', 'Tkinter', 'Sockets'],
  links: [{ label: 'Code', href: `${GH}/file-sharing-app` }],
  problem: 'Moving a file between two nearby computers should not need a USB stick or the cloud.',
  built: [
    'A small file server inside each copy of the app.',
    'A network scan that finds other copies, then lists and downloads their files.',
    'Shared folders, a trusted device list and a history tab.',
  ],
  architecture: {
    nodes: [
      { id: 'ui', label: 'Tkinter UI', sub: 'Files · Devices · Private · History', col: 0, row: 1, kind: 'ui' },
      { id: 'dir', label: 'Shared directory', sub: 'shutil · folders · visibility', col: 1, row: 0, kind: 'store' },
      { id: 'srv', label: 'TCP file server', sub: 'background thread', col: 1, row: 1, kind: 'process' },
      { id: 'scan', label: 'Network scanner', sub: 'subnet probe · 1 to 254', col: 1, row: 2, kind: 'process' },
      { id: 'peer', label: 'Peer instance', sub: 'another MEMO on the LAN', col: 2, row: 1, kind: 'source' },
    ],
    edges: [
      { from: 'ui', to: 'dir', label: 'share / organise' },
      { from: 'ui', to: 'srv', label: 'starts' },
      { from: 'ui', to: 'scan', label: 'scan' },
      { from: 'srv', to: 'dir', label: 'reads' },
      { from: 'srv', to: 'peer', label: 'file list · download' },
      { from: 'scan', to: 'peer', label: 'TCP probe' },
    ],
    caption: 'Each copy of the app both serves and downloads files.',
  },
  decisions: [{ title: 'Stream large files', body: 'Files are sent in small pieces so they never sit fully in memory.' }],
  proof: [],
  next: ['It is not encrypted and private mode needs to be enforced by the server, so use it on trusted networks only.'],
}

const weather: CaseStudy = {
  slug: 'weathersphere',
  name: 'WeatherSphere',
  tagline: 'A weather blog where people post local conditions and search any city.',
  status: 'Deployed',
  tech: ['React', 'Firebase', 'OpenWeatherMap'],
  links: [
    { label: 'Live demo', href: 'https://weather-sphere-theta.vercel.app' },
    { label: 'Code', href: `${GH}/WeatherSphere` },
  ],
  problem: 'Forecasts cover regions. They do not say what it is like on your street right now.',
  built: [
    'A live feed of weather reports posted by visitors.',
    'City search with clear messages when something goes wrong.',
  ],
  architecture: {
    nodes: [
      { id: 'spa', label: 'React SPA', sub: 'Vite · React Router', col: 0, row: 1, kind: 'ui' },
      { id: 'fs', label: 'Firestore', sub: 'reports collection', col: 1, row: 0, kind: 'store' },
      { id: 'owm', label: 'OpenWeatherMap', sub: 'current weather by city', col: 1, row: 2, kind: 'out' },
    ],
    edges: [
      { from: 'spa', to: 'fs', label: 'add report' },
      { from: 'fs', to: 'spa', label: 'live snapshot', dashed: true },
      { from: 'spa', to: 'owm', label: 'city query' },
    ],
    caption: 'The browser talks to both services directly.',
  },
  decisions: [{ title: 'No server of my own', body: 'Firestore pushes new reports to the page as they arrive.' }],
  proof: [],
  next: ['Bring back sign in, add moderation and move the weather request behind a server.'],
}

export const caseStudies: CaseStudy[] = [repopilot, mboko, noura, orders, creators, memo, weather]
export const getCase = (slug: string) => caseStudies.find((c) => c.slug === slug)
export const olderCases = [creators, memo, weather]

/* ─────────── Compact entries (no case study) ─────────── */

export interface Compact {
  name: string
  category: CategoryId
  blurb: string
  status: string
  tech: string[]
  repo?: string
  demo?: string
  note?: string
}

export const mlProjects: Compact[] = [
  {
    name: 'House (rental) price prediction',
    category: 'ml',
    blurb:
      'A Python script trains a scikit-learn RandomForestRegressor (100 trees, depth 15) on a rental listings CSV with 7 features (BHK, size, floor, bathrooms, furnishing, area type, city). A Next.js interface calls a Python prediction script. Only training-set RMSE and R² are computed in code; no held-out evaluation is recorded, so no performance figure is claimed.',
    status: 'Prototype, runs locally',
    tech: ['Python', 'scikit-learn', 'Random Forest', 'Next.js'],
    repo: `${GH}/Machine-Learning/tree/master/house-prediction`,
    note: 'Predicts rental prices despite the name; the training script has a hard-coded local file path.',
  },
  {
    name: 'Sales forecasting',
    category: 'ml',
    blurb:
      'A Next.js app that accepts a sales CSV, trains a one-neuron linear regression in the browser with TensorFlow.js, and plots the forecast with generated insights. Sample CSVs (steady, seasonal, fluctuating, volatile) are included. ARIMA, LSTM and Prophet, listed in the repository README, are not implemented in the code.',
    status: 'Prototype',
    tech: ['TypeScript', 'Next.js', 'TensorFlow.js', 'Linear regression'],
    repo: `${GH}/Machine-Learning/tree/master/sales-forecast`,
  },
  {
    name: 'Product price prediction',
    category: 'ml',
    blurb:
      'A Next.js dashboard with prediction charts and tables. The prediction call is simulated with a timeout, and the displayed accuracy figures are hard-coded UI data. No trained model exists in this folder, so it is a front-end prototype, not an ML implementation.',
    status: 'UI prototype only',
    tech: ['TypeScript', 'Next.js', 'Tailwind CSS'],
    repo: `${GH}/Machine-Learning/tree/master/price-prediction`,
  },
  {
    name: 'Movie recommendation',
    category: 'ml',
    blurb:
      'The folder contains the unmodified create-next-app starter page plus a header/footer and a preferences route. No collaborative or content-based filtering is implemented, despite the repository README.',
    status: 'Not implemented, scaffold only',
    tech: ['Next.js'],
    repo: `${GH}/Machine-Learning/tree/master/movie-recommendation`,
    note: 'Shown for transparency; consider removing or building out.',
  },
]

export const archive: Compact[] = [
  {
    name: 'n8n Academy Foundations',
    category: 'archive',
    blurb: 'All three official n8n Academy Foundations courses (N8N101 to 103) completed, with 12 workflow exports across APIs, webhooks, sub-workflows, AI chains, AI agents and error handling. Certificates and verifiable badges are in the repository.',
    status: 'Complete',
    tech: ['n8n'],
    repo: `${GH}/n8n-academy-foundations`,
  },
  {
    name: 'Working with APIs',
    category: 'archive',
    blurb: 'Four small apps that practise fetching and handling API data: a quiz (Open Trivia DB, React + TypeScript), a recipe browser (TheMealDB), and two weather apps (OpenWeatherMap).',
    status: 'Exercises',
    tech: ['React', 'TypeScript', 'Vite', 'REST APIs'],
    repo: `${GH}/Working-with-APIs`,
    demo: 'https://working-with-apis.vercel.app',
  },
  {
    name: 'React Projects',
    category: 'archive',
    blurb: 'Calculator (with context-based state), tic-tac-toe and a to-do list.',
    status: 'Exercises',
    tech: ['React', 'Vite'],
    repo: `${GH}/React-Projects`,
  },
  {
    name: 'Task Management App',
    category: 'archive',
    blurb: 'Laravel 10 REST API with Vue frontend: task CRUD, status toggle, status filtering, pagination and form-request validation.',
    status: 'Complete (small)',
    tech: ['Laravel', 'PHP', 'Vue', 'MySQL'],
    repo: `${GH}/Task-Management-App`,
    demo: 'https://task-manager-laravel.netlify.app/',
  },
  {
    name: 'Solace',
    category: 'archive',
    blurb: 'A minimalist productivity app combining project tracking, a goal tracker and a focus timer, with global state in dedicated stores.',
    status: 'Deployed',
    tech: ['React', 'TypeScript', 'Vite'],
    repo: `${GH}/Solace`,
    demo: 'https://solaceflow.netlify.app/',
  },
  {
    name: 'Inventory',
    category: 'archive',
    blurb: 'Early-stage inventory and sales app for factories: Express + Prisma + PostgreSQL backend with auth, product, category and sales routes, and a React frontend. A single commit from November 2024.',
    status: 'Early build',
    tech: ['TypeScript', 'Express', 'Prisma', 'PostgreSQL', 'React'],
    repo: `${GH}/Inventory`,
  },
  {
    name: 'Selah',
    category: 'archive',
    blurb: 'A Bible-reading habit app: Expo / React Native client with XP, reading-plan and reflection components, and a FastAPI service for scripture and reading plans. The README describes most features as planned.',
    status: 'In development',
    tech: ['React Native', 'TypeScript', 'FastAPI'],
    repo: `${GH}/selah-bible-learning-app`,
  },
]

// Cards on the Projects page, in order.
export interface Card {
  name: string
  shot: { src: string; alt: string }
  status: string
  sentence: string
  links: { label: string; href: string }[]
}

const card = (c: CaseStudy): Card => ({
  name: c.name,
  shot: c.shot!,
  status: c.status,
  sentence: c.tagline,
  links: [{ label: 'Case study', href: `/work/${c.slug}` }, ...c.links.filter((l) => l.label !== 'Dashboard')],
})

export const cards: Card[] = [
  { ...card(repopilot), sentence: 'Sorts new GitHub issues with AI and sends build failure alerts to Telegram.' },
  card(mboko),
  { ...card(noura), sentence: 'Explainable machine learning for maternal health.' },
  card(orders),
  {
    // Wording follows the repository README: forms rather than plain English, and only Gmail is real.
    name: 'Dispatch',
    shot: { src: '/shots/dispatch-approve.jpg', alt: 'The Dispatch home page showing a bulk email waiting for approval' },
    status: 'MVP',
    sentence: 'Helps a small business set up email tasks, check the plan and approve it before anything is sent.',
    links: [
      { label: 'Live demo', href: 'https://dispatch-ai-one.vercel.app' },
      { label: 'Code', href: `${GH}/Dispatch-AI` },
    ],
  },
]
