export interface RoadmapPhase {
  id: number;
  weeks: string;
  track: "foundations" | "core" | "advanced" | "career";
  trackLabel: string;
  shortTitle: string;
  title: string;
  summary: string;
  topics: string[];
  tools: string[];
  projectTitle: string;
  projectDesc: string;
}

export interface CourseRoadmapConfig {
  badge: string;
  modeLabel: string;
  heading: string;
  description: string;
  metrics: {
    duration: string;
    lessons: string;
    projects: string;
    salary: string;
  };
  filters: Array<{ id: "all" | "foundations" | "core" | "advanced" | "career"; label: string }>;
  phases: RoadmapPhase[];
}

const FULL_STACK_ROADMAP: CourseRoadmapConfig = {
  badge: "CAREER TRACK • 2026",
  modeLabel: "ON-CAMPUS & ONLINE MENTORSHIP",
  heading: "Full Stack Web Development Roadmap",
  description:
    "Follow the 7-phase engineering path from HTML5 and Git foundations to React, Node.js, cloud CI/CD, and your live capstone portfolio.",
  metrics: { duration: "16 Weeks", lessons: "40+ Lessons", projects: "10+ Projects", salary: "₹4L–15L" },
  filters: [
    { id: "all", label: "All 16 Weeks" },
    { id: "foundations", label: "Foundations" },
    { id: "core", label: "Frontend" },
    { id: "advanced", label: "Backend & DB" },
    { id: "career", label: "Cloud & Career" },
  ],
  phases: [
    {
      id: 1,
      weeks: "WEEKS 01–02",
      track: "foundations",
      trackLabel: "FOUNDATIONS",
      shortTitle: "Web Intro & Git",
      title: "Introduction to Web Development",
      summary:
        "Understand how the internet and browsers work, configure VS Code and DevTools, and master version control with Git and GitHub.",
      topics: [
        "Internet architecture & HTTP basics",
        "HTML, CSS & JavaScript overview",
        "VS Code setup & Browser DevTools",
        "Git branching & GitHub workflows",
      ],
      tools: ["VS Code", "Git & GitHub", "Chrome DevTools", "HTML5"],
      projectTitle: "Developer Environment & GitHub Workflow Repo",
      projectDesc:
        "Configure your local toolchain and publish a structured multi-page starter repository with clean commit history.",
    },
    {
      id: 2,
      weeks: "WEEKS 03–04",
      track: "core",
      trackLabel: "FRONTEND",
      shortTitle: "HTML5 & Responsive CSS",
      title: "Front-End Layout & Responsive Design",
      summary:
        "Build semantic, accessible page structures and master modern CSS3 Flexbox, Grid, and mobile-first media queries.",
      topics: [
        "Semantic HTML5 & accessibility landmarks",
        "CSS3 Flexbox & multi-column CSS Grid",
        "Mobile-first breakpoints & media queries",
        "Bootstrap & responsive UI patterns",
      ],
      tools: ["HTML5", "CSS3", "Flexbox & Grid", "Bootstrap"],
      projectTitle: "Responsive Agency Landing Page",
      projectDesc:
        "Design and code a pixel-accurate responsive website that adapts seamlessly across mobile, tablet, and desktop.",
    },
    {
      id: 3,
      weeks: "WEEKS 05–07",
      track: "core",
      trackLabel: "FRONTEND",
      shortTitle: "JavaScript & React.js",
      title: "JavaScript & Front-End Frameworks",
      summary:
        "Dive deep into core JavaScript logic, DOM manipulation, asynchronous fetch, and build Single Page Applications with React.js.",
      topics: [
        "ES6+ syntax, functions, loops & scope",
        "DOM manipulation & event-driven UI",
        "React.js components, hooks & state",
        "Single Page Application (SPA) routing",
      ],
      tools: ["JavaScript ES6+", "React.js", "REST Fetch", "TypeScript"],
      projectTitle: "Interactive Task & Course Tracker SPA",
      projectDesc:
        "Build a dynamic React.js application with live filtering, local state persistence, and responsive feedback.",
    },
    {
      id: 4,
      weeks: "WEEKS 08–10",
      track: "advanced",
      trackLabel: "BACKEND & DB",
      shortTitle: "Node, Express & DBs",
      title: "Back-End Engineering & Databases",
      summary:
        "Architect server-side logic with Node.js and Express, design relational and NoSQL schemas, and ship secure RESTful APIs.",
      topics: [
        "Node.js runtime & Express.js routing",
        "HTTP methods, middleware & RESTful APIs",
        "Relational databases with MySQL",
        "NoSQL document modeling with MongoDB",
      ],
      tools: ["Node.js", "Express.js", "MongoDB", "MySQL"],
      projectTitle: "RESTful E-Commerce & Auth API",
      projectDesc:
        "Create a production-structured backend API with CRUD endpoints, schema validation, and database integration.",
    },
    {
      id: 5,
      weeks: "WEEKS 11–13",
      track: "career",
      trackLabel: "CLOUD & CAREER",
      shortTitle: "Full-Stack & CI/CD",
      title: "Full-Stack Integration & Cloud Deployment",
      summary:
        "Connect React frontends to Node/MongoDB backends, manage application state, automate CI/CD, and deploy to the cloud.",
      topics: [
        "Frontend-to-backend state & data flow",
        "Authentication & protected routes",
        "CI/CD pipelines & automated builds",
        "Cloud hosting on AWS & Vercel",
      ],
      tools: ["MERN Stack", "GitHub Actions", "AWS", "Vercel"],
      projectTitle: "Deployed Full-Stack SaaS Dashboard",
      projectDesc:
        "Integrate client and server into a live cloud-hosted application with automated deployment on push.",
    },
    {
      id: 6,
      weeks: "WEEKS 14–15",
      track: "career",
      trackLabel: "CLOUD & CAREER",
      shortTitle: "Capstone & Portfolio",
      title: "Capstone Project & Portfolio Launch",
      summary:
        "Plan, test, and debug a flagship full-stack capstone project, build your developer portfolio, and prepare for technical interviews.",
      topics: [
        "End-to-end capstone architecture & testing",
        "Debugging & performance optimization",
        "Personal developer portfolio website",
        "Freelancing & technical interview prep",
      ],
      tools: ["Testing", "Portfolio Site", "GitHub Profile", "Mock Interviews"],
      projectTitle: "Flagship Full-Stack Capstone & Portfolio",
      projectDesc:
        "Present a complete, tested, live-deployed capstone application alongside your personal engineering portfolio.",
    },
    {
      id: 7,
      weeks: "WEEK 16",
      track: "core",
      trackLabel: "ADVANCED",
      shortTitle: "PWA, SSR & Trends",
      title: "Advanced Web Topics & Modern Trends",
      summary:
        "Explore cutting-edge web capabilities including Progressive Web Apps (PWAs), Server-Side Rendering (SSR), and Core Web Vitals.",
      topics: [
        "Progressive Web Apps (PWAs) & offline cache",
        "Server-Side Rendering (SSR) with Next.js",
        "Web performance & Core Web Vitals",
        "AI-assisted developer workflows",
      ],
      tools: ["Next.js", "Service Workers", "Lighthouse", "AI Tools"],
      projectTitle: "Offline-Ready Progressive Web App",
      projectDesc:
        "Upgrade your capstone with installable PWA manifest, SSR speed, and 95+ Lighthouse performance.",
    },
  ],
};

const DATA_AI_ROADMAP: CourseRoadmapConfig = {
  badge: "CAREER TRACK • 2026",
  modeLabel: "ON-CAMPUS & ONLINE MENTORSHIP",
  heading: "Data Science, Analytics & AI Roadmap",
  description:
    "Progress across 7 structured phases from Python and SQL fundamentals to Power BI dashboards, machine learning models, and deployed AI apps.",
  metrics: { duration: "16 Weeks", lessons: "45+ Lessons", projects: "8+ Projects", salary: "₹4L–18L" },
  filters: [
    { id: "all", label: "All 16 Weeks" },
    { id: "foundations", label: "Python & SQL" },
    { id: "core", label: "Analytics & BI" },
    { id: "advanced", label: "ML & AI" },
    { id: "career", label: "Capstone & Career" },
  ],
  phases: [
    {
      id: 1,
      weeks: "WEEKS 01–02",
      track: "foundations",
      trackLabel: "PYTHON & SQL",
      shortTitle: "Python & Logic",
      title: "Python Foundations for Data",
      summary: "Learn Python syntax, functions, data structures, and Jupyter Notebook workflows from scratch.",
      topics: ["Python variables, loops & functions", "Lists, dicts, sets & comprehensions", "File handling & virtual environments", "Jupyter Notebook & VS Code setup"],
      tools: ["Python", "Jupyter", "VS Code", "Git"],
      projectTitle: "Automated CSV Expense Analyzer",
      projectDesc: "Write a clean Python script that parses raw records and prints categorized monthly summaries.",
    },
    {
      id: 2,
      weeks: "WEEKS 03–04",
      track: "foundations",
      trackLabel: "PYTHON & SQL",
      shortTitle: "SQL & Databases",
      title: "SQL Querying & Relational Data",
      summary: "Query real relational databases with joins, CTEs, aggregations, and window functions.",
      topics: ["SELECT, WHERE, GROUP BY & HAVING", "INNER, LEFT & multi-table JOINs", "Subqueries & Common Table Expressions", "Window functions for ranking & trends"],
      tools: ["MySQL", "PostgreSQL", "SQL Workbench", "CSV"],
      projectTitle: "Student Enrollment Revenue Queries",
      projectDesc: "Build an analytical SQL query suite answering real revenue, retention, and cohort KPIs.",
    },
    {
      id: 3,
      weeks: "WEEKS 05–07",
      track: "core",
      trackLabel: "ANALYTICS & BI",
      shortTitle: "Pandas & EDA",
      title: "Data Cleaning & Exploratory Analysis",
      summary: "Clean messy real-world datasets, handle missing values, and uncover trends with NumPy and Pandas.",
      topics: ["NumPy arrays & vectorized math", "Pandas DataFrames, merge & groupby", "Handling nulls, outliers & duplicates", "Visualization with Matplotlib & Seaborn"],
      tools: ["NumPy", "Pandas", "Matplotlib", "Seaborn"],
      projectTitle: "E-Commerce Sales EDA Notebook",
      projectDesc: "Produce a documented exploratory report uncovering peak seasons, churn signals, and top products.",
    },
    {
      id: 4,
      weeks: "WEEKS 08–10",
      track: "core",
      trackLabel: "ANALYTICS & BI",
      shortTitle: "Power BI & Excel",
      title: "Business Intelligence & Dashboards",
      summary: "Design executive-ready dashboards in Power BI and Excel with DAX measures and interactive filters.",
      topics: ["Power Query ETL data shaping", "Star schema data modeling", "DAX calculated measures & KPIs", "Interactive Power BI & Excel dashboards"],
      tools: ["Power BI", "Excel", "DAX", "Tableau"],
      projectTitle: "Executive Sales & Growth Dashboard",
      projectDesc: "Publish a multi-page interactive BI dashboard with drill-through KPIs and regional comparisons.",
    },
    {
      id: 5,
      weeks: "WEEKS 11–13",
      track: "advanced",
      trackLabel: "ML & AI",
      shortTitle: "Machine Learning",
      title: "Applied Machine Learning Models",
      summary: "Train, evaluate, and tune supervised and unsupervised ML models with Scikit-learn.",
      topics: ["Linear & Logistic Regression", "Decision Trees, Random Forest & XGBoost", "Train/test splits & cross-validation", "Precision, recall, RMSE & ROC metrics"],
      tools: ["Scikit-learn", "Statistics", "Feature Eng.", "Python"],
      projectTitle: "Customer Churn Prediction Pipeline",
      projectDesc: "Build and benchmark multiple ML classifiers to predict at-risk customers with clear feature importance.",
    },
    {
      id: 6,
      weeks: "WEEKS 14–15",
      track: "advanced",
      trackLabel: "ML & AI",
      shortTitle: "GenAI & Deployment",
      title: "Generative AI & Model Serving",
      summary: "Wrap models and LLM workflows into clean web demos and APIs ready for stakeholders.",
      topics: ["Prompt engineering & RAG basics", "Wrapping ML models with FastAPI", "Interactive apps with Streamlit", "Version control & portfolio publishing"],
      tools: ["FastAPI", "Streamlit", "LLM APIs", "GitHub"],
      projectTitle: "Deployed AI Insights Web App",
      projectDesc: "Ship a live web app where users upload data or ask natural-language questions over datasets.",
    },
    {
      id: 7,
      weeks: "WEEK 16",
      track: "career",
      trackLabel: "CAREER",
      shortTitle: "Portfolio & Interviews",
      title: "Case Studies & Placement Prep",
      summary: "Structure high-impact data case studies and prepare for SQL, Python, and analytics interviews.",
      topics: ["Storytelling with data & metrics", "SQL & Python live coding rounds", "GitHub & LinkedIn portfolio polish", "Mock technical & HR interviews"],
      tools: ["GitHub", "LinkedIn", "Resume", "Mock Interviews"],
      projectTitle: "Industry-Ready Data Portfolio",
      projectDesc: "Graduate with 3 documented end-to-end case studies, dashboards, and live demo links.",
    },
  ],
};

const CYBER_ROADMAP: CourseRoadmapConfig = {
  badge: "CAREER TRACK • 2026",
  modeLabel: "ON-CAMPUS & ONLINE MENTORSHIP",
  heading: "Cyber Security & Ethical Hacking Roadmap",
  description:
    "Follow the 7-phase security engineering path from Linux & networking to OWASP testing, SOC monitoring, and real vulnerability reports.",
  metrics: { duration: "16 Weeks", lessons: "38+ Lessons", projects: "8+ Labs", salary: "₹4L–16L" },
  filters: [
    { id: "all", label: "All 16 Weeks" },
    { id: "foundations", label: "Linux & Networks" },
    { id: "core", label: "Web Security" },
    { id: "advanced", label: "Pentesting & SOC" },
    { id: "career", label: "Capstone & Career" },
  ],
  phases: [
    {
      id: 1,
      weeks: "WEEKS 01–02",
      track: "foundations",
      trackLabel: "FOUNDATIONS",
      shortTitle: "Linux & CLI",
      title: "Linux Systems & Command Line",
      summary: "Master Kali/Ubuntu administration, permissions, processes, bash scripting, and safe lab setups.",
      topics: ["Linux filesystem & permissions", "Users, SSH & service management", "Bash scripting fundamentals", "VirtualBox / VMware lab isolation"],
      tools: ["Kali Linux", "Ubuntu", "Bash", "VirtualBox"],
      projectTitle: "Hardened Local Security Lab",
      projectDesc: "Configure an isolated multi-VM security testing lab with snapshots and SSH key access.",
    },
    {
      id: 2,
      weeks: "WEEKS 03–04",
      track: "foundations",
      trackLabel: "NETWORKING",
      shortTitle: "TCP/IP & Wireshark",
      title: "Networking & Traffic Analysis",
      summary: "Understand packets, DNS, HTTP/HTTPS, firewalls, and inspect live traffic with Wireshark.",
      topics: ["OSI model, TCP/IP & subnetting", "DNS, HTTP/S & TLS handshakes", "Packet capture with Wireshark", "Firewall rules & port scanning basics"],
      tools: ["Wireshark", "Nmap", "TCP/IP", "Firewalls"],
      projectTitle: "Network Recon & Traffic Audit",
      projectDesc: "Analyze sample packet captures to detect suspicious scans, cleartext leaks, and anomalies.",
    },
    {
      id: 3,
      weeks: "WEEKS 05–07",
      track: "core",
      trackLabel: "WEB SECURITY",
      shortTitle: "OWASP Top 10",
      title: "Web Application Security & Testing",
      summary: "Find and remediate real web flaws including SQLi, XSS, CSRF, broken auth, and IDOR.",
      topics: ["OWASP Top 10 vulnerabilities", "Burp Suite intercept & repeater", "Authentication & IDOR flaws", "Input validation & secure headers"],
      tools: ["Burp Suite", "OWASP ZAP", "DevTools", "HTTP"],
      projectTitle: "Vulnerable Web App Audit Report",
      projectDesc: "Test a practice web app and write a professional remediation report with severity ratings.",
    },
    {
      id: 4,
      weeks: "WEEKS 08–10",
      track: "advanced",
      trackLabel: "PENTESTING",
      shortTitle: "API & System VAPT",
      title: "API Hardening & Vulnerability Assessment",
      summary: "Assess REST APIs, rate limits, tokens, and run structured vulnerability scans.",
      topics: ["REST API auth & JWT pitfalls", "Rate limiting & CORS hardening", "Automated scanning & manual verify", "Exploit validation in safe labs"],
      tools: ["Postman", "Nmap", "SQLMap", "OWASP API"],
      projectTitle: "API Security Assessment Playbook",
      projectDesc: "Audit a sample REST API and deliver prioritized fixes covering auth, IDOR, and headers.",
    },
    {
      id: 5,
      weeks: "WEEKS 11–13",
      track: "advanced",
      trackLabel: "SOC DEFENSE",
      shortTitle: "SIEM & Logs",
      title: "SOC Monitoring & Incident Response",
      summary: "Monitor security logs, triage alerts, trace attacker patterns, and respond cleanly.",
      topics: ["Log aggregation & correlation", "Alert triage & false positives", "Malware & phishing indicators", "Incident response lifecycle"],
      tools: ["SIEM Basics", "Linux Logs", "Splunk/ELK", "Threat Intel"],
      projectTitle: "SOC Incident Triage Simulation",
      projectDesc: "Investigate a simulated breach timeline and draft an executive incident summary.",
    },
    {
      id: 6,
      weeks: "WEEKS 14–15",
      track: "career",
      trackLabel: "CAPSTONE",
      shortTitle: "Full VAPT Capstone",
      title: "End-to-End Security Capstone",
      summary: "Execute a complete recon, test, harden, and documentation engagement on a lab target.",
      topics: ["Scoping & rules of engagement", "Recon to reporting workflow", "Remediation re-testing", "Executive vs technical write-ups"],
      tools: ["Markdown Report", "CVSS", "GitHub", "Lab Network"],
      projectTitle: "Complete VAPT Engagement Report",
      projectDesc: "Present a recruiter-ready PDF security report demonstrating practical findings and fixes.",
    },
    {
      id: 7,
      weeks: "WEEK 16",
      track: "career",
      trackLabel: "CAREER",
      shortTitle: "Certs & Placement",
      title: "Certification Guide & Interview Prep",
      summary: "Prepare for SOC Analyst, Junior Pentester, and Security Engineer interviews.",
      topics: ["Pathway to Security+ / CEH basics", "Scenario-based interview Q&A", "Resume & CTF profile polish", "Mock HR & technical rounds"],
      tools: ["Resume", "CTF Labs", "LinkedIn", "Mock Interviews"],
      projectTitle: "Career-Ready Security Portfolio",
      projectDesc: "Graduate with documented lab write-ups, verified certificate, and interview readiness.",
    },
  ],
};

const PROGRAMMING_SLUGS = new Map<string, CourseRoadmapConfig>([
  ["fullstack-web-development", FULL_STACK_ROADMAP],
  ["mern-stack", FULL_STACK_ROADMAP],
  ["mean-stack", FULL_STACK_ROADMAP],
  ["web-development", FULL_STACK_ROADMAP],
  ["web-app-online", FULL_STACK_ROADMAP],
  ["php-training", FULL_STACK_ROADMAP],
  ["wordpress", FULL_STACK_ROADMAP],
  ["software-engineering", FULL_STACK_ROADMAP],
  ["data-structures", FULL_STACK_ROADMAP],
  ["system-design", FULL_STACK_ROADMAP],
  ["devops-course", FULL_STACK_ROADMAP],
  ["data-science-online", DATA_AI_ROADMAP],
  ["data-science-machine-learning", DATA_AI_ROADMAP],
  ["data-analytics", DATA_AI_ROADMAP],
  ["data-analytics-online", DATA_AI_ROADMAP],
  ["business-analytics", DATA_AI_ROADMAP],
  ["cyber-security", CYBER_ROADMAP],
  ["ethical-hacking", CYBER_ROADMAP],
  ["ethical-hacking-online", CYBER_ROADMAP],
]);

export function getRoadmapForSlug(slug: string): CourseRoadmapConfig | null {
  return PROGRAMMING_SLUGS.get(slug) ?? null;
}
