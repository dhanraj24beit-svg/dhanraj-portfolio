export const PROFILE = {
  name: "Dhanraj Laxman Jena",
  shortName: "Dhanraj Jena",
  handle: "dhanraj24beit-svg",
  role: "B.Tech Information Technology Student · Full-Stack & AI Developer",
  headline: "Building Intelligent Digital Experiences Through Code.",
  subheadline:
    "B.Tech Information Technology student, developer and technology enthusiast exploring full-stack engineering, artificial intelligence, game development and modern software systems.",
  location: "Panvel, Maharashtra, India",
  college: "MES Pillai College of Engineering, Panvel",
  degree: "B.Tech in Information Technology",
  graduationYear: "2028",
  email: "dhanraj24beit@student.mes.ac.in",
  phone: "+91 8830156969",
  github: "https://github.com/dhanraj24beit-svg",
  linkedin: "https://www.linkedin.com/in/dhanraj-jena-140a3b426/",
  resumePath: "/Dhanraj_Jena_Resume.pdf",
  heroPortrait: "/images/dhanraj-hero.webp",
  formalPortrait: "/images/dhanraj-about.webp",
};

export const ACADEMIC_HIGHLIGHTS = [
  { label: "First Year CGPA", value: "9.0 / 10" },
  { label: "Second Year CGPA", value: "8.2 / 10" },
  { label: "HSC (Science · 2024)", value: "92.33%" },
  { label: "SSC (2022)", value: "88.40%" },
];

export const SKILL_CATEGORIES = [
  {
    id: "programming",
    label: "Programming",
    description: "Core languages for systems, scripting, and object-oriented design.",
    items: [
      { name: "Python", note: "ML pipelines, FastAPI backends, Pygame" },
      { name: "Java", note: "Object-oriented programming & Android" },
      { name: "C", note: "Foundational systems & data structures" },
      { name: "SQL", note: "Relational queries & schema design" },
    ],
  },
  {
    id: "web",
    label: "Web Development",
    description: "Modern frontend interfaces and typed backend APIs.",
    items: [
      { name: "React", note: "Component architecture & SPAs" },
      { name: "JavaScript", note: "ESNext, async flows, DOM" },
      { name: "TypeScript", note: "Type-safe frontend applications" },
      { name: "HTML5 & CSS3", note: "Semantic markup & responsive layouts" },
      { name: "Node.js", note: "Server-side JS & API integration" },
      { name: "Fastify", note: "High-throughput Node.js services" },
      { name: "FastAPI", note: "Async Python REST APIs & Pydantic" },
      { name: "Tailwind CSS", note: "Utility-first UI systems" },
    ],
  },
  {
    id: "mobile",
    label: "Mobile",
    description: "Native Android application development in team environments.",
    items: [
      { name: "Android Development", note: "Native mobile workflows & UI" },
      { name: "Android Studio", note: "Build, emulation & debugging" },
    ],
  },
  {
    id: "ai-data",
    label: "AI & Data",
    description: "Applied machine learning, forecasting, and LLM integrations.",
    items: [
      { name: "CatBoost & LightGBM", note: "Tabular classification & load forecasting" },
      { name: "Scikit-learn", note: "Preprocessing, baselines & evaluation" },
      { name: "Pandas & DuckDB", note: "Large-scale tabular & Parquet processing" },
      { name: "SHAP", note: "Model explainability & feature attribution" },
      { name: "Gemini & Groq APIs", note: "LLM task planning & reasoning" },
      { name: "PostgreSQL & SQLite", note: "Relational persistence & Alembic migrations" },
    ],
  },
  {
    id: "tools",
    label: "Tools",
    description: "Version control, testing, containerization, and build tooling.",
    items: [
      { name: "Git & GitHub", note: "Branching, PRs, collaborative workflows" },
      { name: "VS Code", note: "Primary development environment" },
      { name: "Vite", note: "Fast frontend bundling & HMR" },
      { name: "Pytest & Vitest", note: "Automated backend & UI testing" },
      { name: "Docker", note: "Multi-service containerization" },
    ],
  },
];

export const FEATURED_PROJECTS = [
  {
    id: "gridsense-ai",
    number: "01",
    title: "GridSense AI — Odisha Energy Hackathon (PS6)",
    subtitle:
      "Problem Statement 6 · Consumer Grievance Intelligence & Decision-Support Platform",
    category: "Odisha Energy Hackathon 2027 · PS6 · AI & Full-Stack",
    status: "PS6 Prototype · Verified",
    featured: true,
    problem:
      "Electricity distribution companies (DISCOMs) handle massive volumes of consumer complaints where critical safety emergencies risk getting buried in routine billing or metering queues.",
    solution:
      "Built an end-to-end grievance intelligence platform combining a React/TypeScript operational dashboard, a FastAPI/SQLAlchemy backend with JWT RBAC, and a local CatBoost ML pipeline with SHAP explainability.",
    contribution:
      "Full-stack architecture, React + Recharts officer workbench, FastAPI API integration, and end-to-end ML pipeline integration.",
    architecture: [
      "Ingestion & DuckDB/PyArrow preprocessing over 742,132 training rows",
      "Dual CatBoost classifiers (complaint type & routing office) with 0.7289 emergency recall on 91,685 validation rows",
      "FastAPI + Alembic + PostgreSQL/SQLite backend with immutable AI recommendations & human override audit trail",
      "React 18 + TypeScript + TanStack Query + Recharts executive & officer workbench",
    ],
    metrics: [
      { label: "Training Rows", value: "742,132" },
      { label: "Emergency Recall", value: "72.89%" },
      { label: "Stack", value: "React · FastAPI · CatBoost" },
    ],
    technologies: [
      "React 18",
      "TypeScript",
      "FastAPI",
      "CatBoost",
      "DuckDB",
      "SHAP",
      "PostgreSQL",
      "Tailwind CSS",
    ],
    github: "https://github.com/dhanraj24beit-svg/GridSense-AI",
    demo: "https://grid-sense-ai-navy.vercel.app/login",
  },
  {
    id: "studymind-ai",
    number: "02",
    title: "StudyMind AI",
    subtitle: "Personal Project · AI-Powered PDF to MCQ Generator",
    category: "Personal Project · AI · Web Application",
    status: "Personal Project · Live",
    featured: true,
    problem:
      "Students reviewing dense PDF study material need a fast way to turn documents into structured multiple-choice practice questions.",
    solution:
      "Built StudyMind AI as a personal project — an AI-powered PDF to MCQ generator with user authentication (Sign Up / Login) deployed as a live web application.",
    contribution:
      "Designed, built, and deployed end-to-end as a solo personal project.",
    architecture: [
      "Authenticated web application with Sign Up and Login flows",
      "AI-powered PDF to multiple-choice question (MCQ) generation workflow",
      "Deployed live on Render",
    ],
    metrics: [
      { label: "Type", value: "Personal Project" },
      { label: "Focus", value: "PDF → MCQ Generation" },
      { label: "Deployment", value: "Live on Render" },
    ],
    technologies: ["AI", "Web Application", "Authentication", "Render"],
    github: "https://github.com/dhanraj24beit-svg/StudyMindAI",
    demo: "https://studymindai-1.onrender.com/",
  },
  {
    id: "orca-marine",
    number: "03",
    title: "ORCA Marine Intelligence",
    subtitle: "Multi-Agent Maritime Safety & Potential Fishing Zone System",
    category: "Smart India Hackathon · Multi-Agent · Full-Stack",
    status: "National Hackathon Prototype",
    featured: true,
    problem:
      "Small-scale fishermen face life-threatening maritime weather shifts, accidental international boundary crossings, and inefficient fuel usage searching for viable fishing zones.",
    solution:
      "Developed a marine intelligence and emergency SOS platform backed by specialized Python agents for ocean telemetry, geo-fencing, potential fishing zones (PFZ), weather risk, and Bhashini regional language translation.",
    contribution:
      "Built frontend/backend integration, authentication and SOS workflows, and multi-agent data pipeline coordination.",
    architecture: [
      "React web interface paired with Node.js/Fastify & PostgreSQL core service",
      "Python orchestrator coordinating geo_agent, ocean_agent, pfz_agent, risk_agent, and weather_agent",
      "GeoJSON maritime boundary proximity alerts & Bhashini multilingual support",
    ],
    metrics: [
      { label: "Event", value: "Smart India Hackathon" },
      { label: "Agents", value: "6 Specialized Modules" },
      { label: "Stack", value: "React · Fastify · Python" },
    ],
    technologies: [
      "React",
      "Node.js",
      "Fastify",
      "PostgreSQL",
      "Python",
      "GeoJSON",
      "Bhashini",
    ],
    github: "https://github.com/dhanraj24beit-svg/ORCAv2",
    demo: null,
  },
  {
    id: "odisha-energy-ps5-ps1",
    number: "04",
    title: "Odisha Energy Innovation 2027 (PS1 & PS5)",
    subtitle: "Feeder Load Forecasting & Rooftop Solar Adoption Platform",
    category: "Energy Systems · ML · FastAPI",
    status: "PS5 Prototype + Demo · PS1 In Development",
    featured: true,
    problem:
      "Grid planners need reliable 15-minute 11 kV feeder demand forecasts to balance load, while households need transparent, subsidy-accurate rooftop solar payback estimates.",
    solution:
      "As part of Team Code Rushers (alongside GridSense AI for PS6 above), contributed to PS5 (Rooftop Solar Calculator for 12 Odisha cities with PVGIS 5.3 irradiance & net-metering math) and PS1 (LightGBM feeder demand forecasting, currently under active development).",
    contribution:
      "Full-stack development & integration across FastAPI dashboards, calculation engines, and planner approval workflows.",
    architecture: [
      "PS5: Python calculation engine (engine.py, rules.json) + FastAPI web calculator & solar desk",
      "PS1 (In Development): 15-minute block LightGBM forecasting across 1,428 feeders with outage-cleaned baselines",
    ],
    metrics: [
      { label: "PS5 Cities", value: "12 Odisha Cities" },
      { label: "PS1 Status", value: "In Development" },
      { label: "Team", value: "Code Rushers" },
    ],
    technologies: ["Python", "FastAPI", "LightGBM", "Scikit-learn", "HTML/CSS", "JavaScript"],
    github: "https://github.com/dhanraj24beit-svg/Odisha-Energy-Innovation-2027",
    demo: null,
  },
  {
    id: "hawkeye-aar",
    number: "05",
    title: "HawkEyeAAR — Simulation Review",
    subtitle: "After-Action Review & Timeline Replay for Counter-Drone Training",
    category: "Simulation · IndexedDB · TypeScript",
    status: "SIH Team Project",
    featured: false,
    problem:
      "Operators reviewing counter-drone threat simulations need frame-accurate replay and persistent event timelines without heavy server round-trips.",
    solution:
      "Built a browser-first after-action review system that records simulation telemetry into IndexedDB via Dexie, enabling smooth timeline scrubbing and scenario inspection.",
    contribution:
      "Frontend simulation review UI, Dexie event persistence, and interactive playback controls.",
    architecture: [
      "Client-side simulation event capture & Dexie IndexedDB store",
      "Timeline scrubber & scenario replay director",
    ],
    technologies: ["TypeScript", "React", "Dexie", "Tailwind CSS", "Vitest", "Playwright"],
    github: "https://github.com/MissionAdak/HawkEyeAAR",
    demo: null,
  },
  {
    id: "ai-daily-planner",
    number: "06",
    title: "AI Daily Planner (To-Do App)",
    subtitle: "LLM-Assisted Task Structuring & Daily Schedule Generator",
    category: "AI · Productivity · Winter Internship",
    status: "Internship Project",
    featured: false,
    problem:
      "Unstructured to-do lists overwhelm users when deciding what to tackle first and how to realistic-timebox a workday.",
    solution:
      "Built a full-stack task management application integrating Gemini and Groq APIs to convert pending tasks into prioritized, actionable daily schedules.",
    contribution:
      "React frontend, Node.js API integration, and Gemini/Groq prompt orchestration.",
    technologies: ["React", "Node.js", "Gemini API", "Groq API"],
    github: "https://github.com/Aryanwavare/Todo-app-project-2",
    demo: null,
  },
  {
    id: "campus-one",
    number: "07",
    title: "Campus One — Android App",
    subtitle: "Collaborative Campus Hub for Events, Study Resources & Lost-and-Found",
    category: "Mobile · Android Studio",
    status: "3rd Year Team Project",
    featured: false,
    problem:
      "College event updates, shared study notes, and lost-and-found notices are scattered across informal chat groups.",
    solution:
      "Collaborated in a student engineering team to build an Android application centralizing college events, academic resources, and lost-and-found tracking.",
    contribution:
      "Android UI modules, event data handling, and collaborative feature integration.",
    technologies: ["Java", "Android Studio", "XML"],
    github: null,
    demo: null,
  },
  {
    id: "nagraj-ka-gola",
    number: "08",
    title: "Nagraj Ka Gola",
    subtitle: "Multi-Level 2D Arcade Snake Game with Enemy AI",
    category: "Game Development · Python",
    status: "2nd Year Project",
    featured: false,
    problem:
      "Exploring real-time game loops, collision physics, and escalating level design from scratch without a heavy game engine.",
    solution:
      "Designed and built a multi-level 2D Snake action game in Python and Pygame featuring obstacle maps, score tracking, and an enemy snake in the final stage.",
    contribution:
      "Core game loop, collision detection, level progression, and enemy snake behavior.",
    technologies: ["Python", "Pygame"],
    github: "https://github.com/dhanraj24beit-svg/Nagraj-Ka-Gola",
    demo: null,
  },
  {
    id: "sports-website",
    number: "09",
    title: "Sports Website",
    subtitle: "Full-Stack Sports Portal & Backend Integration",
    category: "Web Development · Full-Stack",
    status: "2nd Year Project",
    featured: false,
    problem:
      "Connecting responsive frontend sports content and user forms to structured backend logic.",
    solution:
      "Developed a full-stack sports web application linking interactive UI views with server-side request handling.",
    contribution:
      "Frontend layout, form workflows, and backend route integration.",
    technologies: ["HTML5", "CSS3", "JavaScript", "Python"],
    github: null,
    demo: null,
  },
];

export const ENGINEERING_LAB = [
  {
    id: "lab-catboost-shap",
    tag: "ML PIPELINE · VERIFIED",
    title: "Emergency Recall Optimization with CatBoost & SHAP",
    summary:
      "Evaluated class-imbalanced electricity grievance routing across 742k training records, prioritizing emergency recall (72.89%) and non-causal SHAP decision factors for officer transparency.",
    stack: ["CatBoost", "DuckDB", "SHAP", "PyArrow"],
    status: "Implemented in GridSense AI",
  },
  {
    id: "lab-multi-agent",
    tag: "SYSTEMS · MULTI-AGENT",
    title: "Maritime Telemetry & Geo-Fence Orchestration",
    summary:
      "Coordinated independent Python agents for weather, ocean state, PFZ scoring, and GeoJSON maritime boundary proximity alerts behind a Fastify API.",
    stack: ["Python", "Fastify", "GeoJSON", "PostgreSQL"],
    status: "Implemented in ORCAv2",
  },
  {
    id: "lab-feeder-forecast",
    tag: "R&D · IN DEVELOPMENT",
    title: "Outage-Cleaned 15-Minute Feeder Load Forecasting",
    summary:
      "Experimenting with LightGBM horizon-agnostic load ratios and outage/spike filtering across 1,428 11 kV feeders for Odisha grid balancing.",
    stack: ["LightGBM", "Pandas", "FastAPI"],
    status: "Active R&D (PS1)",
  },
  {
    id: "lab-skillforge",
    tag: "CONCEPT · EXPERIMENTAL",
    title: "SkillForge — AI Career Simulator",
    summary:
      "An experimental concept exploring adaptive technical role simulations, scenario-based engineering challenges, and structured skill-gap feedback.",
    stack: ["Concept Design", "LLM Workflows", "Interactive UI"],
    status: "Experimental Concept",
  },
];

export const EXPERIENCE_AND_ACHIEVEMENTS = {
  experience: [
    {
      role: "Winter Intern — Full-Stack & AI Development",
      organization: "Winter Internship Project (To-Do App AI Daily Planner)",
      period: "Winter Internship",
      description:
        "Built and iterated on an AI-powered daily planning web application using React, Node.js, Gemini, and Groq APIs to transform pending tasks into structured schedules.",
      tags: ["React", "Node.js", "Gemini", "Groq"],
    },
    {
      role: "Full-Stack Development & Integration",
      organization: "Team Code Rushers · Odisha Energy Innovation Hackathon 2027",
      period: "2026 – 2027",
      description:
        "Led full-stack integration across energy forecasting (PS1), rooftop solar adoption (PS5), and consumer grievance intelligence (PS6 / GridSense AI).",
      tags: ["React", "TypeScript", "FastAPI", "PostgreSQL"],
    },
  ],
  achievements: [
    {
      year: "2026 – 2027",
      title: "Odisha Energy Innovation Hackathon 2027 (Team Code Rushers)",
      detail:
        "Built GridSense AI for Problem Statement 6 (PS6 — Consumer Grievance Intelligence), alongside PS5 (Rooftop Solar Adoption Platform) and PS1 (Feeder Load Forecasting, in development).",
    },
    {
      year: "2026",
      title: "Smart India Hackathon (SIH) 2026 Participant",
      detail:
        "Competed at the national level building ORCA Marine Intelligence and contributing to HawkEyeAAR under tight competition deadlines.",
    },
    {
      year: "2024 – 2028",
      title: "Academic Standing — Pillai College of Engineering",
      detail:
        "Maintaining strong academic performance in B.Tech IT (First Year CGPA: 9.0, Second Year CGPA: 8.2; HSC: 92.33%, SSC: 88.40%).",
    },
    {
      year: "First Year",
      title: "Hack Celestial Participant",
      detail:
        "Participated in first-year collegiate hackathon, building rapid prototypes and collaborating in team sprints.",
    },
    {
      year: "Certifications",
      title: "Technical Workshops & Certifications",
      detail:
        "Completed Python Programming Online Certification, Cyber Security Workshop (Pillai's Festival), Web Development with Python Workshop, and Game Development with Python Workshop.",
    },
  ],
};

export const FALLBACK_GITHUB_REPOS = [
  {
    name: "GridSense-AI",
    description:
      "Consumer Grievance Intelligence & Operational Decision-Support Platform for DISCOMs (FastAPI, React, CatBoost, SHAP).",
    language: "Python",
    html_url: "https://github.com/dhanraj24beit-svg/GridSense-AI",
    stargazers_count: 0,
    forks_count: 0,
  },
  {
    name: "Odisha-Energy-Innovation-2027",
    description:
      "Team Code Rushers prototypes for Energy Demand Forecasting (PS1), Rooftop Solar (PS5), and Grievance Intelligence (PS6).",
    language: "Python",
    html_url: "https://github.com/dhanraj24beit-svg/Odisha-Energy-Innovation-2027",
    stargazers_count: 0,
    forks_count: 0,
  },
  {
    name: "Nagraj-Ka-Gola",
    description:
      "Multi-level 2D Snake action game built with Python and Pygame featuring obstacles and an enemy snake boss level.",
    language: "Python",
    html_url: "https://github.com/dhanraj24beit-svg/Nagraj-Ka-Gola",
    stargazers_count: 1,
    forks_count: 0,
  },
  {
    name: "ORCAv2",
    description:
      "Multi-agent marine intelligence and emergency SOS platform for fishermen.",
    language: "Python",
    html_url: "https://github.com/dhanraj24beit-svg/ORCAv2",
    stargazers_count: 0,
    forks_count: 0,
  },
  {
    name: "dhanraj-portfolio",
    description: "Personal developer portfolio built with React, Vite, and Three.js.",
    language: "JavaScript",
    html_url: "https://github.com/dhanraj24beit-svg/dhanraj-portfolio",
    stargazers_count: 0,
    forks_count: 0,
  },
];
