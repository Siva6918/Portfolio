/**
 * Instant Fallback & Resume Sync Mock Data
 * Ensures the website renders instantaneously even if the remote Render instance is waking up from cold sleep,
 * and keeps public SDE + AI Evaluation profile data complete.
 */

export const fallbackProfile = {
  name: 'Venkatasiva Reddy Vasantha',
  role: 'AI Evaluation Contributor & Daily AI Power User | Software Developer & Engineer',
  headline: 'AI Evaluation Contributor & Daily AI Power User | Software Developer & Engineer',
  shortBio:
    'Remote AI evaluation contributor and B.Tech CSE student (graduating April 2027, CGPA 8.1/10) at RGMCET with hands-on experience in full-stack development (React, Node.js, Java, MongoDB) and rubric-based AI evaluation.',
  bio:
    'Remote AI evaluation contributor and B.Tech Computer Science and Engineering student (graduating April 2027, CGPA 8.1/10, No Backlogs) at RGMCET with hands-on experience in full-stack development (React, Node.js, Java, MongoDB) and rubric-based AI evaluation. Contributed on Outlier AI—including Project Aether (side-by-side audio, video, and image comparisons) and chatbot response evaluation covering factual verification, hallucination detection, constraint checklists, and concise ranking rationales. Daily user of Gemini (Google AI Pro) and Google AI Studio—plus ChatGPT for cross-checking outputs—across coding, debugging, research, and structured workflows. Solved 400+ coding problems and focused on accurate, objective evaluation and clean software engineering.',
  longBio:
    'Remote AI evaluation contributor and B.Tech Computer Science and Engineering student (graduating April 2027, CGPA 8.1/10, No Backlogs) at RGMCET with hands-on experience in full-stack development (React, Node.js, Java, MongoDB) and rubric-based AI evaluation. Contributed on Outlier AI—including Project Aether and chatbot response evaluation—while building AI-integrated full-stack systems like CareerGPT and Inveni Stay.',
  college: 'Rajeev Gandhi Memorial College of Engineering and Technology (RGMCET), Nandyal',
  graduationYear: '2027',
  cgpa: '8.1',
  location: 'Kadapa / Nandyal, Andhra Pradesh, India',
  email: 'vasanthavenkatasiva@gmail.com',
  phone: '+91 9502486918',
  github: 'https://github.com/Siva6918',
  linkedin: 'https://www.linkedin.com/in/venkatasiva-reddy/',
  socials: {
    github: 'https://github.com/Siva6918',
    linkedin: 'https://www.linkedin.com/in/venkatasiva-reddy/',
    portfolio: 'https://sivereddydev.in',
  },
  gamingTier: 'Heroic / Clutch Tactician',
  nowCurrentlyBuilding: 'CareerGPT — AI Career Mentoring & Placement Readiness System (React, FastAPI, OpenAI/Gemini)',
  nowLearning: 'LLM Evaluation, RLHF Rubrics, Red-Teaming & Scalable Cloud Architectures',
  nowExploring: 'Multimodal AI Evaluation (Project Aether), Gemini / Google AI Studio Workflows & FastAPI',
  nowNext: 'Software Engineering & AI Evaluation roles (B.Tech CSE graduating April 2027)',
  stats: {
    githubCommits: '500+',
    hackathonsWon: '3',
    codingProblems: '400+',
    projectsShipped: '12+',
  },
};

export const fallbackProjects = [
  {
    _id: 'proj-careergpt',
    title: 'CareerGPT — AI Career Mentoring & Placement Readiness System',
    slug: 'careergpt-ai-career-mentoring',
    shortDescription:
      'AI mentor that analyzes a student’s resume and interview answers, identifies skill gaps, and scores placement readiness.',
    problem:
      'Students lack structured, objective feedback on how well their resumes and interview answers match target engineering roles.',
    solution:
      'Built an AI mentoring platform using React, FastAPI, Python, PostgreSQL/SQLite, and OpenAI/Gemini that evaluates resumes and interview responses to generate personalized learning roadmaps, project ideas, and role-match percentages.',
    features: [
      'Resume & Interview Answer Analysis',
      'Placement Readiness Scoring & Role-Match Percentages',
      'Skill Gap Identification',
      'Personalized Learning Roadmaps & Project Ideas',
    ],
    technologies: ['React', 'FastAPI', 'Python', 'PostgreSQL', 'SQLite', 'OpenAI', 'Gemini'],
    category: 'AI / Full-Stack',
    duration: 'Sep 2026 – Present',
    thumbnail: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=800',
    repositoryUrl: 'https://github.com/Siva6918',
    liveUrl: '',
  },
  {
    _id: 'proj-invenistay',
    title: 'Inveni Stay — Room & PG Discovery Platform (AWS Hackathon)',
    slug: 'inveni-stay-aws-hackathon',
    shortDescription:
      'Enables people relocating to a new city to check room availability, floor plans, and Street View before arrival with an AI search assistant.',
    problem:
      'People relocating to a new city struggle to verify room availability, layout, and surroundings remotely before arrival.',
    solution:
      'Engineered a serverless discovery platform with React, TypeScript, AWS Lambda, DynamoDB, and Cognito featuring floor plans, Street View, and an AI assistant converting natural language queries (e.g., "single room under 6000 with food") into matching rooms with clear reasons.',
    features: [
      'Natural Language AI Room Search Assistant',
      'Live Room Availability & Floor Plans',
      'Street View Location Verification',
      'Serverless AWS Lambda, DynamoDB & Cognito Auth',
    ],
    technologies: ['React', 'TypeScript', 'AWS Lambda', 'DynamoDB', 'Cognito'],
    category: 'Cloud / AI / Full-Stack',
    duration: 'Jun 2026 – Sep 2026',
    thumbnail: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=800',
    repositoryUrl: 'https://github.com/Siva6918',
    liveUrl: '',
  },
  {
    _id: '1',
    title: 'NutriCloud — E-Commerce & Security Monitoring Platform',
    slug: 'nutricloud-monitor',
    shortDescription:
      'Online store featuring a monitoring layer that flags bots and unusual behavior using a risk score with live admin risk charts.',
    problem:
      'E-commerce platforms face automated bot traffic and anomalous session behavior that static rules fail to catch.',
    solution:
      'Built a Next.js, Node.js, Express, MongoDB, and Redis store with a live behavioral monitoring layer, dynamic risk scoring, Recharts admin dashboard, and JWT role-based authentication.',
    features: [
      'Bot & Anomaly Detection Risk Scoring',
      'Admin Dashboard with Live Recharts Risk Visualizations',
      'Role-Based Access Authentication using JWT',
      'Redis Caching & MongoDB Persistence',
    ],
    technologies: ['Next.js', 'Node.js', 'Express', 'MongoDB', 'Redis', 'JWT', 'Recharts'],
    category: 'Security / Full-Stack',
    duration: 'Nov 2025 – Feb 2026',
    thumbnail: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=800',
    repositoryUrl: 'https://github.com/Siva6918',
    liveUrl: '',
  },
];

export const fallbackSkills = [
  // Languages & Web
  { _id: 'sk-java', name: 'Java', category: 'Languages & Web', proficiency: 'Advanced', level: 90 },
  { _id: 'sk-python', name: 'Python', category: 'Languages & Web', proficiency: 'Advanced', level: 88 },
  { _id: 'sk-js', name: 'JavaScript', category: 'Languages & Web', proficiency: 'Advanced', level: 92 },
  { _id: 'sk-ts', name: 'TypeScript', category: 'Languages & Web', proficiency: 'Intermediate', level: 84 },
  { _id: 'sk-sql', name: 'SQL', category: 'Languages & Web', proficiency: 'Advanced', level: 86 },
  { _id: 'sk-htmlcss', name: 'HTML5 & CSS3', category: 'Languages & Web', proficiency: 'Expert', level: 94 },
  { _id: 'sk-react', name: 'React.js', category: 'Languages & Web', proficiency: 'Advanced', level: 92 },
  { _id: 'sk-node', name: 'Node.js & Express.js', category: 'Languages & Web', proficiency: 'Advanced', level: 88 },
  { _id: 'sk-tailwind', name: 'Tailwind CSS', category: 'Languages & Web', proficiency: 'Expert', level: 95 },
  { _id: 'sk-rest', name: 'REST APIs', category: 'Languages & Web', proficiency: 'Advanced', level: 90 },
  { _id: 'sk-db', name: 'MongoDB / MySQL / PostgreSQL', category: 'Languages & Web', proficiency: 'Advanced', level: 86 },

  // AI, Evaluation & Data
  { _id: 'sk-llm-eval', name: 'LLM & Model Evaluation', category: 'AI, Evaluation & Data', proficiency: 'Advanced', level: 92 },
  { _id: 'sk-rlhf', name: 'RLHF Rating', category: 'AI, Evaluation & Data', proficiency: 'Advanced', level: 90 },
  { _id: 'sk-prompt', name: 'Prompt Engineering & Writing', category: 'AI, Evaluation & Data', proficiency: 'Advanced', level: 92 },
  { _id: 'sk-genai', name: 'Generative AI (Gemini, AI Studio, ChatGPT)', category: 'AI, Evaluation & Data', proficiency: 'Expert', level: 94 },
  { _id: 'sk-redteam', name: 'Red-Teaming & Hallucination Detection', category: 'AI, Evaluation & Data', proficiency: 'Advanced', level: 88 },
  { _id: 'sk-ml', name: 'Machine Learning & Deep Learning', category: 'AI, Evaluation & Data', proficiency: 'Intermediate', level: 82 },
  { _id: 'sk-nlp-cv', name: 'NLP & Computer Vision', category: 'AI, Evaluation & Data', proficiency: 'Intermediate', level: 82 },
  { _id: 'sk-annotation', name: 'Data, Text, Image & Video Labeling', category: 'AI, Evaluation & Data', proficiency: 'Advanced', level: 90 },
  { _id: 'sk-qa', name: 'QA Testing, Content Moderation & Code Review', category: 'AI, Evaluation & Data', proficiency: 'Advanced', level: 88 },

  // DevOps, Cloud & Tools
  { _id: 'sk-git', name: 'Git & GitHub', category: 'Cloud & Tools', proficiency: 'Advanced', level: 92 },
  { _id: 'sk-aws', name: 'AWS (Lambda, DynamoDB, Cognito)', category: 'Cloud & Tools', proficiency: 'Intermediate', level: 80 },
  { _id: 'sk-postman', name: 'Postman & VS Code', category: 'Cloud & Tools', proficiency: 'Advanced', level: 90 },
  { _id: 'sk-linux', name: 'Linux Basics & Cybersecurity', category: 'Cloud & Tools', proficiency: 'Intermediate', level: 80 },

  // Quantitative & Core CS
  { _id: 'sk-dsa', name: 'Data Structures & Algorithms (400+ Solved)', category: 'Quantitative & Core CS', proficiency: 'Advanced', level: 90 },
  { _id: 'sk-cs', name: 'OOP, DBMS, OS & Computer Networks', category: 'Quantitative & Core CS', proficiency: 'Advanced', level: 88 },
  { _id: 'sk-math', name: 'Probability, Statistics, Calculus & Combinatorics', category: 'Quantitative & Core CS', proficiency: 'Advanced', level: 86 },

  // Writing & Language
  { _id: 'sk-writing', name: 'Technical & Academic Writing / Editing', category: 'Writing & Language', proficiency: 'Advanced', level: 90 },
  { _id: 'sk-lang', name: 'Localization, Transcription & Subtitling (English, Telugu)', category: 'Writing & Language', proficiency: 'Advanced', level: 90 },
];

export const fallbackExperience = [
  {
    _id: 'exp-outlier',
    role: 'AI Evaluation Contributor',
    company: 'Outlier AI',
    startDate: 'Oct 2026',
    endDate: 'Oct 2026',
    mode: 'Remote',
    location: 'Remote',
    description:
      'Contributed to human-in-the-loop AI evaluation and structured annotation workflows across text and multimodal models, grading competing chatbot responses side by side against detailed rubrics for truthfulness, factual accuracy, reasoning, instruction following, and clarity.',
    responsibilities: [
      'Converted each prompt into an explicit verification checklist (required headings, bullet formats, length limits, and negative constraints) and used word counters and Ctrl+F to verify strict technical rules such as word caps, banned terms, and valid JSON.',
      'Flagged subtle hallucinations, invented sources, missed exclusions, and off-topic drift, writing concise, objective rationales explaining model rankings and required corrections.',
      'Contributed to Project Aether, comparing AI-generated audio, video, and images side by side on prompt adherence, realism, overall quality, and visual or audio artifacts.',
    ],
    technologies: [
      'LLM Evaluation',
      'RLHF Rating',
      'Project Aether',
      'Fact Verification',
      'Prompt Constraints',
      'Multimodal QA',
    ],
  },
  {
    _id: 'exp-eduskills',
    role: 'Java Full Stack Developer Intern',
    company: 'EduSkills',
    startDate: 'Jun 2026',
    endDate: 'Dec 2026',
    mode: 'Remote',
    location: 'Remote',
    description:
      'Built, tested, and debugged frontend and backend components for a full-stack web application as part of a remote Java internship.',
    responsibilities: [
      'Collaborated on RESTful workflows, server-side logic, and end-to-end validation to implement requirements cleanly and verify functionality across development stages.',
    ],
    technologies: ['Java', 'REST APIs', 'Frontend', 'Backend', 'Full-Stack Testing'],
  },
];

export const fallbackCertifications = [
  {
    _id: 'cert-ibm-prompt',
    title: 'Prompt Engineering',
    organization: 'IBM',
    issueDate: '2026',
    description: 'Structured prompt design, constraint checklists, and LLM output optimization workflows.',
  },
  {
    _id: 'cert-ibm-ai',
    title: 'AI Engineer',
    organization: 'IBM',
    issueDate: '2026',
    description: 'End-to-end AI engineering, generative AI integration, and applied machine learning workflows.',
  },
  {
    _id: 'cert-efset',
    title: 'English Certificate',
    organization: 'EF SET',
    issueDate: '2026',
    description: 'Verified English proficiency for technical writing, rubric evaluation, and remote collaboration.',
  },
  {
    _id: 'cert-mongodb',
    title: 'MongoDB Associate Developer',
    organization: 'MongoDB',
    issueDate: 'Dec 2025',
    description: 'Document modeling, indexing, aggregation pipelines, and production MongoDB application development.',
  },
  {
    _id: 'cert-aws',
    title: 'AWS Academy Graduate – Cloud Foundations',
    organization: 'Amazon Web Services (AWS)',
    issueDate: 'Jul 2024',
    description: 'Core AWS cloud concepts, serverless compute, storage, security, and cloud architecture.',
  },
  {
    _id: 'cert-gfg-dsa',
    title: 'Data Structures and Algorithms',
    organization: 'GeeksforGeeks',
    issueDate: '2025',
    description: 'Algorithmic problem solving, complexity analysis, trees, graphs, and dynamic programming.',
  },
  {
    _id: 'cert-gfg-mern',
    title: 'MERN Stack Developer & GfG Full Stack Developer Bootcamp',
    organization: 'GeeksforGeeks',
    issueDate: '2025',
    description: 'Full-stack web engineering with MongoDB, Express.js, React.js, and Node.js plus GfG 160 – 160 Days of Problem Solving.',
  },
];

export const fallbackAchievements = [
  {
    _id: 'ach-kaggle',
    title: '1st Rank — College Kaggle Competition',
    rank: '1st Rank',
    event: 'College Kaggle Machine Learning & Data Competition',
    organization: 'RGMCET',
    year: '2026',
    description: 'Secured 1st place in the college Kaggle competition through structured feature engineering, model evaluation, and iterative tuning.',
  },
  {
    _id: 'ach-coding-400',
    title: '400+ Coding Problems Solved',
    rank: '400+ Problems',
    event: 'Competitive Programming & DSA Practice',
    organization: 'LeetCode, CodeChef, HackerRank & GeeksforGeeks',
    year: '2023 - 2026',
    description: 'Solved 400+ algorithmic and data-structure problems across LeetCode, CodeChef, HackerRank, and GeeksforGeeks.',
  },
  {
    _id: 'ach-web-2nd',
    title: '2nd Rank — College Coding & Web Development Events',
    rank: '2nd Rank',
    event: 'College Coding & Web Development Competitions',
    organization: 'RGMCET',
    year: '2024–25',
    description: 'Placed 2nd in college coding and web development events under timed engineering constraints.',
  },
];

export const fallbackNotes = [
  {
    _id: '1',
    title: 'Rubric-Based LLM Evaluation & Hallucination Detection Workflows',
    slug: 'rubric-based-llm-evaluation-workflows',
    category: 'AI Evaluation',
    date: '2026-10-15',
    readTime: '5 min read',
    summary:
      'Turning complex prompts into explicit verification checklists—headings, negative constraints, word caps, and JSON validation—for objective side-by-side model grading.',
  },
  {
    _id: '2',
    title: 'Optimizing MERN & FastAPI Applications for Zero-Lag Interaction',
    slug: 'optimizing-mern-applications-for-zero-lag',
    category: 'Architecture',
    date: '2026-09-20',
    readTime: '6 min read',
    summary:
      'A deep dive into query memoization, optimistic UI updates, Redis caching, and clean REST API design.',
  },
];
