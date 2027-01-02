export type OnlineHighlight = {
  icon: "cohort" | "projects" | "community";
  title: string;
  description: string;
  points: string[];
};

export type OnlineRoadmapStep = {
  number: number;
  titleMain: string;
  titleAccent: string;
  description: string;
};

export type OnlineMilestone = {
  label: string;
  duration: string;
  meta: string;
  description: string;
  topics: string[];
  screenshot?: string;
};

export type OnlineTrack = {
  name: string;
  subtitle: string;
  originalPrice: string;
  price: string;
  taxNote: string;
  features: string[];
};

export type OnlineComparisonRow = {
  feature: string;
  growth: string;
  career: string;
};

export type OnlineFaq = {
  question: string;
  answer: string;
};

export type OnlineCourseData = {
  slug: string;
  heroTitleTop: string;
  heroTitleAccent: string;
  heroDescription: string;
  heroBullets: string[];
  heroImage: string;
  heroImageAlt: string;
  roadmapTitle?: string;
  highlightsPrefix: string;
  highlightsSubtitle: string;
  highlights: OnlineHighlight[];
  bannerTitle: string;
  bannerDescription: string;
  bannerImage: string;
  bannerImageAlt: string;
  bannerCtaLabel: string;
  roadmap: OnlineRoadmapStep[];
  curriculumPrefix: string;
  curriculumSubtitle: string;
  comparisonHeadingPrefix?: string;
  comparisonHeadingAccent?: string;
  faqHeading?: string;
  faqDescription?: string;
  blogHeading?: string;
  blogDescription?: string;
  stats: {
    duration: string;
    mode: string;
    liveSessions: string;
    projects: string;
    supportNote: string;
  };
  milestones: OnlineMilestone[];
  tracks: {
    growth: OnlineTrack;
    career: OnlineTrack;
  };
  comparisonRows: OnlineComparisonRow[];
  faqs: OnlineFaq[];
};

const sharedPricing = {
  growth: {
    name: "Growth Track",
    subtitle: "Upskill for freelancing, startups, and career growth",
    originalPrice: "₹4,999 Per Month",
    price: "₹2,999 Per Month",
    taxNote: "Inclusive Of All Taxes",
    features: [
      "20 Weeks Structured Live Online Program",
      "20+ Real-World Projects & Case Studies",
      "Community Access & Mentor Support",
    ],
  },
  career: {
    name: "Career Track",
    subtitle: "Become job-ready with dedicated placement support",
    originalPrice: "₹5,999 Per Month",
    price: "₹3,999 Per Month",
    taxNote: "Inclusive Of All Taxes",
    features: [
      "20 Weeks Advanced Program & Mentorship",
      "25+ Industry-Level Projects & Certification",
      "100% Placement Assistance & Career Support",
    ],
  },
};

function makeComparisonRows(
  duration: string,
  growthHours: string,
  careerHours: string,
  idealFor: string,
  primaryGoalCareer: string,
  primaryGoalGrowth = "Upskill for Career Growth, Freelancing & Portfolio Building",
): OnlineComparisonRow[] {
  return [
    { feature: "Primary Goal", growth: primaryGoalGrowth, career: primaryGoalCareer },
    { feature: "Ideal For", growth: idealFor, career: "Students, Job Seekers & Career Switchers" },
    { feature: "Placement Support", growth: "Guidance & Mentorship Support", career: "Dedicated Placement Team" },
    { feature: "Job Guarantee", growth: "Not Included", career: "Included" },
    { feature: "Program Duration", growth: duration, career: duration },
    { feature: "Hours of Learning", growth: growthHours, career: careerHours },
    { feature: "1:1 Mock Interviews", growth: "1 Mock Interview", career: "2 Mock Interviews" },
    { feature: "LOR from Company", growth: "Not Applicable", career: "Available" },
    { feature: "Mentor Success Team", growth: "Included", career: "Included" },
    { feature: "Certification", growth: "Included", career: "Included" },
    { feature: "Program Fee", growth: "₹2,999 Per Month", career: "₹3,999 Per Month" },
  ];
}

export const onlineCoursesData: Record<string, OnlineCourseData> = {
  "web-app-online": {
    slug: "web-app-online",
    heroTitleTop: "Full Stack & Native App Development Online",
    heroTitleAccent: "Mentorship Program",
    heroDescription:
      "Modern businesses rely on websites and mobile apps, making Full Stack & Native App Development one of today’s most valuable tech skills. Netcoder Technology’s Online Full Stack & Native App Development Course helps students and aspiring developers learn practical web and mobile app development through flexible online training. The course covers Frontend Development, Backend Development, APIs, Databases, Responsive Websites, Mobile App Development, and Full Stack Workflows through live online classes and practical projects. Students gain hands-on experience building modern web and mobile applications using industry-focused development practices.",
    heroBullets: [
      "20-Week Structured Developer Program",
      "Build Real Websites & APIs",
      "Mobile App Development Training",
      "Internship & Placement Support",
    ],
    heroImage: "/site-assets/images/full-stack-development.webp",
    heroImageAlt: "Full Stack & Native App Development Online Course",
    roadmapTitle: "Training Roadmap",
    highlightsPrefix: "Full Stack & App Development:",
    highlightsSubtitle: "Explore what this Full Stack & Mobile App Development program is powered with.",
    highlights: [
      {
        icon: "cohort",
        title: "Cohort-Based Coding",
        description: "Learn development in a collaborative cohort where you build, debug, and grow together.",
        points: [
          "Work on real-world coding projects with peers",
          "Learn faster through code reviews and teamwork",
        ],
      },
      {
        icon: "projects",
        title: "Hands-On Project Building",
        description: "Build real websites, APIs, and mobile apps using modern technologies.",
        points: [
          "Create full stack applications from scratch",
          "Deploy live projects and build your portfolio",
        ],
      },
      {
        icon: "community",
        title: "Developer Community & Support",
        description: "Be part of a strong developer ecosystem with continuous support and guidance.",
        points: [
          "Get mentorship, doubt solving & code reviews",
          "Connect with developers, alumni & hiring partners",
        ],
      },
    ],
    bannerTitle: "Ready To Build Real Web & Mobile Applications?",
    bannerDescription:
      "Join Netcoder Technology’s Online Full Stack & Native App Development program and learn how modern websites and mobile apps are designed, developed, and deployed using practical coding, live projects, and industry-focused online training.",
    bannerImage: "/site-images/full-stact-development.webp",
    bannerImageAlt: "Build web and mobile applications",
    bannerCtaLabel: "Contact Us",
    roadmap: [
      {
        number: 1,
        titleMain: "Programming",
        titleAccent: "Fundamentals",
        description: "Build a strong foundation in programming with HTML, CSS, JavaScript, and logic building. Understand core concepts like variables, loops, functions, and problem-solving.",
      },
      {
        number: 2,
        titleMain: "Frontend",
        titleAccent: "Development",
        description: "Learn to create modern, responsive user interfaces using HTML, CSS, Bootstrap, and advanced JavaScript. Build interactive and visually appealing web applications.",
      },
      {
        number: 3,
        titleMain: "Backend",
        titleAccent: "Development",
        description: "Master server-side development using Node.js, Express, and APIs. Learn how to handle authentication, routing, and server logic for dynamic applications.",
      },
      {
        number: 4,
        titleMain: "Database",
        titleAccent: "Management",
        description: "Understand databases like MongoDB and SQL. Learn how to store, manage, and retrieve data efficiently for real-world applications.",
      },
      {
        number: 5,
        titleMain: "App Development &",
        titleAccent: "Deployment",
        description: "Build full-stack web apps and mobile apps. Learn deployment using platforms like GitHub, Netlify, and cloud services to make your projects live.",
      },
      {
        number: 6,
        titleMain: "Portfolio &",
        titleAccent: "Career Launch",
        description: "Create a professional portfolio with real-world projects, prepare for interviews, and get ready for job opportunities or freelance work in development.",
      },
    ],
    curriculumPrefix: "Full Stack & App Development",
    curriculumSubtitle:
      "A complete overview of our Full Stack Web & Mobile App Development program, covering frontend, backend, databases, APIs, deployment, real-world projects, and hands-on app building experience.",
    comparisonHeadingPrefix: "Choose Your",
    comparisonHeadingAccent: "Learning Track",
    faqHeading: "Frequently Asked Questions",
    faqDescription: "Find quick answers to the most common questions about our Full Stack & App Development training program, curriculum, and career support.",
    blogHeading: "Latest Blogs",
    blogDescription: "Visit our blog to discover comprehensive information.",
    stats: {
      duration: "20 Weeks",
      mode: "Online",
      liveSessions: "120+ hrs",
      projects: "21+",
      supportNote: "+ Placement Support",
    },
    milestones: [
      {
        label: "Milestone 1 – Duration:",
        duration: "2 Weeks",
        meta: "Programming Fundamentals & Web Basics • 6 Live Sessions • 2 Projects • 2 Case Studies",
        description: "This milestone builds on a strong foundation in full stack development by covering programming basics, web structure, and core development concepts. You will learn how websites work, write your first code, and understand the logic behind modern applications.",
        screenshot: "/images/course-art/online-course-milestones/milestone-1-weeks.png",
        topics: [
          "How the web works: HTTP, browsers, hosting & DNS",
          "Semantic HTML5 structure, forms & accessibility basics",
          "Modern CSS3: Flexbox, Grid, responsive media queries",
          "JavaScript fundamentals: variables, loops, functions & ES6+",
        ],
      },
      {
        label: "Milestone 2 – Duration:",
        duration: "5 Weeks",
        meta: "Frontend Development & Advanced JavaScript • 12 Live Sessions • 2 Projects",
        description: "This milestone focuses on building modern and dynamic user interfaces using advanced JavaScript and frontend frameworks. You will learn to create responsive, interactive, and real-world web applications.",
        screenshot: "/images/course-art/online-course-milestones/milestone-2-weeks.png",
        topics: [
          "DOM manipulation, async/await, Fetch API & JSON handling",
          "React fundamentals: components, props, state & hooks",
          "Routing, forms, validation & state management patterns",
          "Responsive UI projects with Bootstrap & CSS modules",
        ],
      },
      {
        label: "Milestone 3 – Duration:",
        duration: "4 Weeks",
        meta: "Backend Development & APIs • 12 Live Sessions",
        description: "This milestone covers server-side development, APIs, and backend logic. You will learn how to build scalable applications and connect frontend with backend systems.",
        screenshot: "/images/course-art/online-course-milestones/milestone-3-weeks.png",
        topics: [
          "Node.js runtime, modules, npm & environment configuration",
          "Express.js routing, middleware & error handling",
          "Designing RESTful APIs with CRUD operations",
          "Authentication & authorization with JWT and bcrypt",
        ],
      },
      {
        label: "Milestone 4 – Duration:",
        duration: "4 Weeks",
        meta: "Database & Full Stack Integration • 12 Live Sessions",
        description: "This milestone focuses on databases and integrating full-stack applications. You will learn how to store, manage, and retrieve data efficiently while building complete applications.",
        screenshot: "/images/course-art/online-course-milestones/milestone-4-weeks.png",
        topics: [
          "MongoDB & Mongoose schemas, queries & aggregations",
          "Relational database essentials with SQL & MySQL",
          "Connecting React frontend to Node/Express backend APIs",
          "Building e-commerce, dashboard & CRUD capstone apps",
        ],
      },
      {
        label: "Milestone 5 – Duration:",
        duration: "2 Weeks",
        meta: "Deployment, Portfolio & Career Readiness • 6 Live Sessions",
        description: "This milestone focuses on deploying applications, building a strong portfolio, and preparing for developer careers with real-world interview practice.",
        screenshot: "/images/course-art/online-course-milestones/milestone-5-weeks.png",
        topics: [
          "React Native fundamentals: screens, navigation & API integration",
          "Git, GitHub collaboration & branching workflows",
          "Deployment on Vercel, Netlify & cloud hosting platforms",
          "Resume review, mock interviews & live portfolio showcase",
        ],
      },
    ],
    tracks: {
      growth: {
        ...sharedPricing.growth,
        subtitle: "Upskill in Full Stack & App Development for Freelancing, Startups & Career Growth",
        features: [
          "20 Weeks Full Stack & App Development Program",
          "20+ Real-World Projects (Web + Mobile Apps)",
          "Community Access & Mentor Support",
        ],
      },
      career: {
        ...sharedPricing.career,
        subtitle: "Become Job-Ready Full Stack Developer with Placement Support",
        features: [
          "20 Weeks Advanced Full Stack & App Development",
          "25+ Industry-Level Projects & Certification",
          "100% Placement Assistance & Career Support",
        ],
      },
    },
    comparisonRows: makeComparisonRows(
      "20 Weeks",
      "120+ Hours",
      "150+ Hours",
      "Students, Business Owners, Freelancers & Professionals",
      "Land a Full-Time Digital Marketing Job",
      "Upskill for Career, Freelancing, Business & Marketing Growth"
    ),
    faqs: [
      {
        question: "Who Can Join Full Stack & App Development Course?",
        answer: "This program is ideal for beginners, college students, and working professionals who want to build websites, web apps, and mobile applications from scratch.",
      },
      {
        question: "Do I Need Coding Experience Before Joining?",
        answer: "No prior experience is required. We start from basics like HTML, CSS, and JavaScript, then gradually move to advanced frameworks and backend development.",
      },
      {
        question: "What Technologies Will I Learn?",
        answer: "You will learn frontend (HTML, CSS, JavaScript, React), backend (Node.js, Express), databases (MongoDB/MySQL), and mobile app development basics.",
      },
      {
        question: "Will I Build Real Projects During The Course?",
        answer: "Yes, you will work on real-world projects like portfolio websites, e-commerce apps, CRUD systems, and full-stack applications for hands-on experience.",
      },
      {
        question: "Will I Get A Certificate And Placement Support?",
        answer: "Yes, you will receive a completion certificate and get guidance for internships, resume building, and job placement opportunities.",
      },
      {
        question: "Do You Provide Live Projects Or Internships?",
        answer: "Yes, selected students get internship opportunities and work on live projects to gain real industry experience in full stack and app development.",
      },
    ],
  },

  "data-science-online": {
    slug: "data-science-online",
    heroTitleTop: "Data Science & AI Online",
    heroTitleAccent: "Mentorship Program",
    heroDescription:
      "Data Science, Machine Learning, and Artificial Intelligence are driving today's fastest-growing careers. Netcoder Technology's Online Data Science & AI Course helps students, graduates, and professionals master Python, Statistics, SQL, Power BI, Machine Learning, Deep Learning, and Generative AI basics through live interactive classes and real-world industry projects.",
    heroBullets: [
      "20-Week Structured AI & Data Program",
      "Master Python, ML & Predictive Models",
      "Hands-On Power BI & SQL Projects",
      "Internship & Placement Support",
    ],
    heroImage: "/site-images/machine-learning.webp",
    heroImageAlt: "Online Data Science & AI Course",
    highlightsPrefix: "Data Science & AI:",
    highlightsSubtitle: "Explore what this Data Science, Machine Learning & AI program is packed with.",
    highlights: [
      {
        icon: "cohort",
        title: "Live Cohort Learning",
        description: "Learn Python, ML, and AI concepts alongside peers with live mentor-led coding sessions.",
        points: [
          "Solve real datasets collaboratively in live labs",
          "Interactive Q&A, debugging & guided code reviews",
        ],
      },
      {
        icon: "projects",
        title: "Real-World AI Projects",
        description: "Work on practical datasets covering analytics, forecasting, NLP, and ML models.",
        points: [
          "Build end-to-end prediction & classification pipelines",
          "Publish notebooks and dashboards to your portfolio",
        ],
      },
      {
        icon: "community",
        title: "Mentor Community & Support",
        description: "Grow with continuous guidance from data scientists, mentors, and hiring partners.",
        points: [
          "1:1 doubt solving and project feedback sessions",
          "Resume, GitHub & interview prep support",
        ],
      },
    ],
    bannerTitle: "Ready To Launch Your Career In Data Science & AI?",
    bannerDescription:
      "Join Netcoder Technology's Online Data Science & AI mentorship program to learn how real organizations use Python, SQL, Power BI, and Machine Learning to turn raw data into intelligent decisions.",
    bannerImage: "/site-images/DataScience-BusinessAnalytics.webp",
    bannerImageAlt: "Data Science and AI learning",
    bannerCtaLabel: "Contact Us",
    roadmap: [
      {
        number: 1,
        titleMain: "Python & Math",
        titleAccent: "Foundations",
        description: "Build strong fundamentals in Python programming, data structures, descriptive statistics, probability, and linear algebra tailored for data science.",
      },
      {
        number: 2,
        titleMain: "Data Analysis &",
        titleAccent: "EDA",
        description: "Master NumPy, Pandas, Matplotlib, and Seaborn to clean messy datasets, perform exploratory data analysis, and uncover actionable patterns.",
      },
      {
        number: 3,
        titleMain: "SQL &",
        titleAccent: "BI Dashboards",
        description: "Write analytical SQL queries and build interactive executive dashboards using Power BI and DAX to communicate business insights clearly.",
      },
      {
        number: 4,
        titleMain: "Machine Learning",
        titleAccent: "Algorithms",
        description: "Implement regression, classification, clustering, decision trees, SVMs, and ensemble models using Scikit-learn with proper evaluation metrics.",
      },
      {
        number: 5,
        titleMain: "NLP, Time Series &",
        titleAccent: "AI",
        description: "Explore Natural Language Processing, forecasting techniques, feature engineering, hyperparameter tuning, and modern AI workflows.",
      },
      {
        number: 6,
        titleMain: "Capstone &",
        titleAccent: "Career Launch",
        description: "Deliver end-to-end industry capstone projects, polish your portfolio and resume, and prepare for Data Scientist, ML, and AI roles.",
      },
    ],
    curriculumPrefix: "Data Science & AI",
    curriculumSubtitle:
      "A comprehensive overview of our Online Data Science & AI curriculum covering Python, SQL, Power BI, Machine Learning, NLP, and real-world deployment.",
    stats: {
      duration: "20 Weeks",
      mode: "Online",
      liveSessions: "120+ Hrs",
      projects: "18+",
      supportNote: "+ Placement Support",
    },
    milestones: [
      {
        label: "Milestone 1 – Duration:",
        duration: "3 Weeks",
        meta: "Python Programming & Statistics • 9 Live Sessions • 2 Projects",
        description: "Build a solid foundation in Python syntax, functions, OOP, and the statistical thinking required for machine learning.",
        topics: [
          "Python basics, data structures, loops & functional programming",
          "Object-oriented Python & Jupyter Notebook workflows",
          "Descriptive statistics, probability & distributions",
          "Hypothesis testing, correlation & regression intuition",
        ],
      },
      {
        label: "Milestone 2 – Duration:",
        duration: "4 Weeks",
        meta: "Data Manipulation, EDA & Visualization • 12 Live Sessions • 3 Projects",
        description: "Clean, transform, and analyze real-world datasets using NumPy, Pandas, and visualization libraries.",
        topics: [
          "NumPy arrays, vectorization & numerical computing",
          "Pandas DataFrames: merging, grouping, pivoting & cleaning",
          "Exploratory Data Analysis & handling missing/outlier values",
          "Visual storytelling with Matplotlib & Seaborn",
        ],
      },
      {
        label: "Milestone 3 – Duration:",
        duration: "3 Weeks",
        meta: "SQL & Power BI Dashboards • 9 Live Sessions • 2 Projects",
        description: "Learn to retrieve business data with SQL and present executive-ready insights through interactive Power BI dashboards.",
        topics: [
          "SQL joins, subqueries, CTEs & window functions",
          "Power Query ETL & data modeling fundamentals",
          "DAX formulas, KPIs & dynamic dashboard visuals",
          "Business storytelling for stakeholders",
        ],
      },
      {
        label: "Milestone 4 – Duration:",
        duration: "6 Weeks",
        meta: "Machine Learning & Feature Engineering • 18 Live Sessions • 4 Projects",
        description: "Master supervised and unsupervised learning algorithms with real datasets, evaluation metrics, and model optimization.",
        topics: [
          "Linear & logistic regression, KNN & Naive Bayes",
          "Decision trees, random forests, XGBoost & SVMs",
          "Clustering (K-Means, hierarchical) & PCA",
          "Feature engineering, cross-validation & hyperparameter tuning",
        ],
      },
      {
        label: "Milestone 5 – Duration:",
        duration: "4 Weeks",
        meta: "NLP, AI Basics & Career Readiness • 12 Live Sessions • 2 Projects",
        description: "Apply text analytics, time-series forecasting, and AI concepts while building your capstone portfolio and interview readiness.",
        topics: [
          "NLP with spaCy: tokenization, NER & sentiment analysis",
          "Time series analysis & forecasting fundamentals",
          "Generative AI basics & prompt workflows for data teams",
          "Capstone presentation, mock interviews & resume prep",
        ],
      },
    ],
    tracks: sharedPricing,
    comparisonRows: makeComparisonRows(
      "20 Weeks",
      "120+ Hours",
      "160+ Hours",
      "Graduates, Analysts, Freelancers & Working Professionals",
      "Land a Full-Time Data Scientist or ML Engineer Role"
    ),
    faqs: [
      {
        question: "Who can join Data Science & AI course?",
        answer: "This course is ideal for beginners, graduates, and working professionals who want to build a career in Data Science, Artificial Intelligence, and Machine Learning.",
      },
      {
        question: "Do I need a strong math or coding background?",
        answer: "No, you don’t need advanced math or coding knowledge. We start from basics and gradually cover Python, statistics, and machine learning concepts in a simple way.",
      },
      {
        question: "What technologies will I learn?",
        answer: "You will learn Python, NumPy, Pandas, Matplotlib, Machine Learning, Deep Learning, AI models, and tools like Jupyter Notebook and Scikit-learn.",
      },
      {
        question: "Will I work on real-world data projects?",
        answer: "Yes, you will work on real datasets like sales prediction, fraud detection, recommendation systems, and AI-based classification projects.",
      },
      {
        question: "Will I get a certificate after completion?",
        answer: "Yes, you will receive a recognized certificate after completing the course, which helps in job applications and internships.",
      },
      {
        question: "Is there internship or placement support?",
        answer: "Yes, we provide internship opportunities, project-based learning, resume building, and placement assistance for eligible students.",
      },
    ],
  },

  "data-analytics-online": {
    slug: "data-analytics-online",
    heroTitleTop: "Data Analytics Online",
    heroTitleAccent: "Mentorship Program",
    heroDescription:
      "Every modern business depends on data-driven decisions. Netcoder Technology's Online Data Analytics Course teaches Excel, SQL, Power BI, dashboard creation, business reporting, and data visualization through live interactive classes, practical case studies, and real-world analytics projects designed for beginners and aspiring analysts.",
    heroBullets: [
      "16-Week Practical Analytics Program",
      "Master Excel, SQL & Power BI",
      "Build Executive Dashboards & Reports",
      "Certification & Career Support",
    ],
    heroImage: "/site-images/Data analysis-pana.webp",
    heroImageAlt: "Online Data Analytics Course",
    highlightsPrefix: "Data Analytics:",
    highlightsSubtitle: "Explore what this Excel, SQL & Power BI Data Analytics program is packed with.",
    highlights: [
      {
        icon: "cohort",
        title: "Interactive Live Sessions",
        description: "Learn analytics directly from experienced mentors with real-time demonstrations and doubt clearing.",
        points: [
          "Guided hands-on labs with real business datasets",
          "Recorded sessions available for quick revision",
        ],
      },
      {
        icon: "projects",
        title: "Dashboard & Reporting Projects",
        description: "Create portfolio-ready reports and interactive dashboards that recruiters actually look for.",
        points: [
          "Build end-to-end sales, HR & finance dashboards",
          "Translate raw data into clear business recommendations",
        ],
      },
      {
        icon: "community",
        title: "Career & Mentor Support",
        description: "Stay supported throughout your learning journey with project reviews and interview guidance.",
        points: [
          "Resume, LinkedIn & portfolio building workshops",
          "Mock interviews for analyst & BI roles",
        ],
      },
    ],
    bannerTitle: "Ready To Turn Raw Data Into Business Insights?",
    bannerDescription:
      "Join Netcoder Technology's Online Data Analytics mentorship program and master Excel, SQL, Power BI, and visual storytelling through live classes and real-world business case studies.",
    bannerImage: "/site-images/DataScience-BusinessAnalytics.webp",
    bannerImageAlt: "Data Analytics dashboards",
    bannerCtaLabel: "Contact Us",
    roadmap: [
      {
        number: 1,
        titleMain: "Analytics & Excel",
        titleAccent: "Foundations",
        description: "Learn spreadsheet modeling, lookup functions, pivot tables, data cleaning, and KPI tracking in Microsoft Excel.",
      },
      {
        number: 2,
        titleMain: "SQL Querying &",
        titleAccent: "Databases",
        description: "Master SQL syntax, joins, aggregations, subqueries, and window functions to extract accurate data from relational databases.",
      },
      {
        number: 3,
        titleMain: "Data Cleaning &",
        titleAccent: "ETL",
        description: "Use Power Query and structured workflows to transform raw, inconsistent data into clean, analysis-ready models.",
      },
      {
        number: 4,
        titleMain: "Power BI &",
        titleAccent: "DAX",
        description: "Design interactive dashboards, calculated measures, custom visuals, and automated executive reports in Power BI.",
      },
      {
        number: 5,
        titleMain: "Data Storytelling &",
        titleAccent: "Cases",
        description: "Apply analytical thinking to real retail, finance, marketing, and operations case studies with clear executive presentations.",
      },
      {
        number: 6,
        titleMain: "Portfolio &",
        titleAccent: "Career Launch",
        description: "Compile your dashboards into a recruiter-ready portfolio and prepare for Data Analyst and Business Analyst interviews.",
      },
    ],
    curriculumPrefix: "Data Analytics",
    curriculumSubtitle:
      "A practical overview of our Online Data Analytics program covering Excel, SQL, Power Query, Power BI, DAX, business reporting, and real-world case studies.",
    stats: {
      duration: "16 Weeks",
      mode: "Online",
      liveSessions: "100+ Hrs",
      projects: "15+",
      supportNote: "+ Placement Support",
    },
    milestones: [
      {
        label: "Milestone 1 – Duration:",
        duration: "3 Weeks",
        meta: "Excel & Business Analytics Basics • 9 Live Sessions • 2 Projects",
        description: "Build fluency in formulas, pivot tables, data cleaning, and KPI reporting using Microsoft Excel.",
        topics: [
          "XLOOKUP, INDEX-MATCH, logical & conditional formulas",
          "Pivot tables, slicers & interactive Excel dashboards",
          "Data validation, formatting & spreadsheet hygiene",
          "Descriptive business metrics & summary reporting",
        ],
      },
      {
        label: "Milestone 2 – Duration:",
        duration: "4 Weeks",
        meta: "SQL for Data Analysis • 12 Live Sessions • 3 Projects",
        description: "Query, join, filter, and aggregate real relational databases to answer business questions efficiently.",
        topics: [
          "SELECT, WHERE, GROUP BY, HAVING & ORDER BY",
          "INNER, LEFT, RIGHT & SELF JOINs in real schemas",
          "Subqueries, CTEs & CASE statements",
          "Window functions: ROW_NUMBER, RANK & running totals",
        ],
      },
      {
        label: "Milestone 3 – Duration:",
        duration: "3 Weeks",
        meta: "Power Query & Data Modeling • 9 Live Sessions • 2 Projects",
        description: "Automate ETL workflows and design clean star-schema data models for fast, accurate analytics.",
        topics: [
          "Importing CSV, Excel, web & SQL data sources",
          "Cleaning, merging, appending & unpivoting tables",
          "Fact & dimension tables, relationships & cardinality",
          "Date tables & reusable reporting models",
        ],
      },
      {
        label: "Milestone 4 – Duration:",
        duration: "4 Weeks",
        meta: "Power BI, DAX & Dashboards • 12 Live Sessions • 3 Projects",
        description: "Create polished, interactive Power BI dashboards powered by essential DAX measures and time intelligence.",
        topics: [
          "Core DAX: CALCULATE, FILTER, SUMX & iterators",
          "Time intelligence: YTD, MTD, YoY growth comparisons",
          "Dashboard UX, layout hierarchy & color best practices",
          "Publishing, sharing & scheduled refresh basics",
        ],
      },
      {
        label: "Milestone 5 – Duration:",
        duration: "2 Weeks",
        meta: "Case Studies, Portfolio & Interview Prep • 6 Live Sessions • 2 Capstones",
        description: "Present end-to-end analytics case studies, build your portfolio site, and practice technical & HR interviews.",
        topics: [
          "Sales, marketing & operations capstone projects",
          "Translating insights into slide decks & executive summaries",
          "SQL & Power BI interview question drills",
          "Resume optimization & LinkedIn portfolio showcase",
        ],
      },
    ],
    tracks: sharedPricing,
    comparisonRows: makeComparisonRows(
      "16 Weeks",
      "100+ Hours",
      "130+ Hours",
      "Beginners, Graduates, Operations & Business Professionals",
      "Land a Full-Time Data or Business Analyst Job"
    ),
    faqs: [
      {
        question: "How Are Online Data Analytics Classes Conducted?",
        answer: "Our online classes are conducted through live interactive sessions with expert mentors, practical demonstrations, assignments, and real-time doubt support to ensure an effective learning experience.",
      },
      {
        question: "Is This Online Course Beginner Friendly?",
        answer: "Yes, this training program is designed for beginners, students, graduates, and working professionals who want to build practical skills in analytics, reporting, and data visualization.",
      },
      {
        question: "Which Analytics Tools Will I Learn?",
        answer: "The course covers Excel, Power BI, SQL, dashboard creation, reporting tools, and data visualization techniques used in modern analytics and business environments.",
      },
      {
        question: "Are Live Projects Included In Training?",
        answer: "Yes, students work on practical assignments, case studies, dashboards, and real-world analytics projects to gain hands-on industry experience.",
      },
      {
        question: "Can I Access Recorded Sessions Later?",
        answer: "Yes, recorded sessions and learning resources are provided so students can revise concepts and continue learning at their own pace.",
      },
      {
        question: "What Career Roles Can I Apply For?",
        answer: "After completing the program, learners can explore opportunities such as Data Analyst, Business Analyst, Reporting Analyst, Dashboard Developer, and Analytics Associate.",
      },
      {
        question: "Do You Provide Certification & Career Support?",
        answer: "Yes, Netcoder Technology provides certification, project guidance, portfolio support, interview preparation, and career assistance for learners.",
      },
    ],
  },

  "digital-marketing-online": {
    slug: "digital-marketing-online",
    heroTitleTop: "Digital Marketing Online",
    heroTitleAccent: "Mentorship Program",
    heroDescription:
      "Every brand needs online visibility, qualified leads, and measurable ROI. Netcoder Technology's Online Digital Marketing Training Program teaches SEO, Social Media Marketing, Google Ads, Meta Ads, Content Strategy, Branding, and Performance Marketing through live practical sessions and real campaign execution.",
    heroBullets: [
      "16-Week Live Performance Program",
      "SEO, Social Media & Paid Ads",
      "Live Campaign & Analytics Training",
      "Internship & Job Assistance",
    ],
    heroImage: "/site-images/digital-marketing.webp",
    heroImageAlt: "Online Digital Marketing Training Program",
    highlightsPrefix: "Digital Marketing:",
    highlightsSubtitle: "Explore what this SEO, Social Media & Performance Marketing program is packed with.",
    highlights: [
      {
        icon: "cohort",
        title: "Live Campaign Labs",
        description: "Plan, launch, and optimize real digital campaigns alongside mentors and peers.",
        points: [
          "Audit live websites & social media accounts",
          "Weekly campaign critiques and growth reviews",
        ],
      },
      {
        icon: "projects",
        title: "Multi-Channel Portfolio",
        description: "Build case studies across SEO, content marketing, Google Ads, and Meta Ads.",
        points: [
          "Create full-funnel lead generation strategies",
          "Track conversions & ROI with Google Analytics",
        ],
      },
      {
        icon: "community",
        title: "Agency & Mentor Support",
        description: "Learn from active practitioners with guidance for jobs, freelancing, and business growth.",
        points: [
          "Client pitching, reporting & freelance basics",
          "Resume prep, mock interviews & placement support",
        ],
      },
    ],
    bannerTitle: "Ready To Master Growth, Ads & Digital Strategy?",
    bannerDescription:
      "Join Netcoder Technology's Online Digital Marketing program to learn SEO, Social Media, Google Ads, Meta Ads, and Analytics by working on real brand campaigns with mentor feedback.",
    bannerImage: "/site-images/social-media-marketing.webp",
    bannerImageAlt: "Digital marketing campaign strategy",
    bannerCtaLabel: "Contact Us",
    roadmap: [
      {
        number: 1,
        titleMain: "Digital & Brand",
        titleAccent: "Foundations",
        description: "Understand marketing funnels, customer personas, positioning, websites, and landing page conversion fundamentals.",
      },
      {
        number: 2,
        titleMain: "Search Engine",
        titleAccent: "Optimization",
        description: "Master keyword research, on-page SEO, technical audits, content clusters, local SEO, and ethical link-building strategies.",
      },
      {
        number: 3,
        titleMain: "Social Media &",
        titleAccent: "Content",
        description: "Plan content calendars, short-form reels, copywriting, and organic growth playbooks across Instagram, LinkedIn, and YouTube.",
      },
      {
        number: 4,
        titleMain: "Google Ads &",
        titleAccent: "Meta Ads",
        description: "Build, target, budget, and optimize high-converting search, display, shopping, and paid social advertising campaigns.",
      },
      {
        number: 5,
        titleMain: "Analytics &",
        titleAccent: "Automation",
        description: "Measure traffic, funnels, and campaign ROI using Google Analytics 4, Search Console, UTM tracking, and email automation.",
      },
      {
        number: 6,
        titleMain: "Portfolio &",
        titleAccent: "Career Launch",
        description: "Present live campaign case studies, prepare for agency or in-house roles, and get ready to pitch freelance clients.",
      },
    ],
    curriculumPrefix: "Digital Marketing",
    curriculumSubtitle:
      "A complete overview of our Online Digital Marketing program covering SEO, Social Media, Google Ads, Meta Ads, Content Marketing, Analytics, and real campaigns.",
    stats: {
      duration: "16 Weeks",
      mode: "Online",
      liveSessions: "100+ Hrs",
      projects: "16+",
      supportNote: "+ Placement Support",
    },
    milestones: [
      {
        label: "Milestone 1 – Duration:",
        duration: "2 Weeks",
        meta: "Marketing Fundamentals & Web Basics • 6 Live Sessions • 2 Audits",
        description: "Understand modern digital channels, audience research, branding, and high-converting landing page structure.",
        topics: [
          "Customer journey, TOFU/MOFU/BOFU marketing funnels",
          "Buyer personas, value propositions & brand voice",
          "Landing page UX, CTAs & conversion basics",
          "WordPress & basic website optimization overview",
        ],
      },
      {
        label: "Milestone 2 – Duration:",
        duration: "4 Weeks",
        meta: "SEO & Content Marketing • 12 Live Sessions • 3 Projects",
        description: "Drive sustainable organic traffic with practical keyword strategy, on-page SEO, technical checks, and blog systems.",
        topics: [
          "Keyword research, search intent & competitor analysis",
          "On-page SEO, meta tags, internal linking & schema basics",
          "Technical SEO audits & Google Search Console workflows",
          "Local SEO, Google Business Profile & content calendars",
        ],
      },
      {
        label: "Milestone 3 – Duration:",
        duration: "3 Weeks",
        meta: "Social Media Marketing & Branding • 9 Live Sessions • 3 Projects",
        description: "Grow engaged communities and build recognizable brand content across major social platforms.",
        topics: [
          "Instagram, LinkedIn & YouTube organic growth playbooks",
          "Copywriting frameworks, hooks & reel scripting",
          "Creative direction with Canva & content scheduling",
          "Community management & influencer collaboration basics",
        ],
      },
      {
        label: "Milestone 4 – Duration:",
        duration: "4 Weeks",
        meta: "Google Ads & Meta Ads (PPC) • 12 Live Sessions • 4 Campaigns",
        description: "Master paid acquisition with structured campaign setup, targeting, creative testing, and ROI optimization.",
        topics: [
          "Google Search, Display & remarketing campaigns",
          "Meta Ads Manager: objectives, audiences & pixels",
          "Ad copywriting, A/B testing & bid optimization",
          "Budgeting, CPL/CPA/ROAS tracking & scaling",
        ],
      },
      {
        label: "Milestone 5 – Duration:",
        duration: "3 Weeks",
        meta: "Analytics, Email & Career Readiness • 9 Live Sessions • 2 Capstones",
        description: "Measure what matters, automate lead nurturing, and package your results into job-winning case studies.",
        topics: [
          "Google Analytics 4 events, funnels & attribution",
          "Email marketing flows & affiliate marketing basics",
          "Client reporting dashboards & freelance proposal prep",
          "Mock interviews, resume review & placement guidance",
        ],
      },
    ],
    tracks: sharedPricing,
    comparisonRows: makeComparisonRows(
      "16 Weeks",
      "100+ Hours",
      "130+ Hours",
      "Students, Business Owners, Freelancers & Professionals",
      "Land a Full-Time Digital Marketing Job"
    ),
    faqs: [
      {
        question: "Who can join Online Digital Marketing course?",
        answer: "This Online Digital Marketing course is perfect for beginners, students, entrepreneurs, freelancers, and working professionals who want to build a career in digital marketing or grow their business online.",
      },
      {
        question: "Do I need any experience for Digital Marketing training?",
        answer: "No prior experience is required. We start from basics like SEO, social media marketing, and website fundamentals and move to advanced strategies like Google Ads and performance marketing.",
      },
      {
        question: "What will I learn in Digital Marketing course online?",
        answer: "You will learn SEO (Search Engine Optimization), Social Media Marketing (SMM), Google Ads (PPC), Email Marketing, Content Marketing, Affiliate Marketing, and Analytics tools like Google Analytics.",
      },
      {
        question: "Is Digital Marketing a good career option?",
        answer: "Yes, Digital Marketing is one of the fastest-growing career fields. Every business needs online marketing experts to promote products, increase sales, and grow brand visibility.",
      },
      {
        question: "Will I work on real projects during training?",
        answer: "Yes, you will work on live projects such as SEO campaigns, social media page growth, Google Ads campaigns, and website marketing strategies for real experience.",
      },
      {
        question: "Will I get a certificate after completion?",
        answer: "Yes, you will receive a completion certificate in Digital Marketing which can help you in job applications, freelancing, and internships.",
      },
      {
        question: "Do you provide internship or job assistance?",
        answer: "Yes, we provide internship opportunities, resume building support, interview preparation, and job assistance in Digital Marketing roles.",
      },
    ],
  },

  "ethical-hacking-online": {
    slug: "ethical-hacking-online",
    heroTitleTop: "Ethical Hacking & Cyber Security Online",
    heroTitleAccent: "Mentorship Program",
    heroDescription:
      "Organizations need skilled defenders to safeguard networks, cloud infrastructure, and web applications. Netcoder Technology's Online Ethical Hacking Course trains students and IT enthusiasts in networking, Linux, penetration testing, vulnerability assessment, web security, and real-world cyber defense through live hands-on labs.",
    heroBullets: [
      "20-Week Hands-On Security Program",
      "Kali Linux & Penetration Testing Labs",
      "Web App & Network Security Training",
      "Internship & Placement Support",
    ],
    heroImage: "/site-images/Cyber attack-pana.webp",
    heroImageAlt: "Online Ethical Hacking & Cyber Security Course",
    highlightsPrefix: "Ethical Hacking:",
    highlightsSubtitle: "Explore what this Ethical Hacking & Cyber Security program is packed with.",
    highlights: [
      {
        icon: "cohort",
        title: "Guided Live Security Labs",
        description: "Practice ethical hacking safely in simulated environments with step-by-step mentor walkthroughs.",
        points: [
          "Real-time lab demos using industry security tools",
          "Collaborative CTF challenges & threat analysis",
        ],
      },
      {
        icon: "projects",
        title: "Penetration Testing Projects",
        description: "Perform reconnaissance, vulnerability scanning, exploitation demos, and remediation reporting.",
        points: [
          "Simulate real-world web & network security audits",
          "Write professional vulnerability assessment reports",
        ],
      },
      {
        icon: "community",
        title: "Cyber Mentor Community",
        description: "Stay current with modern threats and receive guidance for security roles and certifications.",
        points: [
          "1:1 doubt solving and lab troubleshooting",
          "Career prep for SOC, VAPT & Ethical Hacker roles",
        ],
      },
    ],
    bannerTitle: "Ready To Defend Systems & Master Ethical Hacking?",
    bannerDescription:
      "Join Netcoder Technology's Online Ethical Hacking program to build practical skills in Linux, networking, vulnerability assessment, penetration testing, and web application security through guided labs.",
    bannerImage: "/site-images/cyber-security.webp",
    bannerImageAlt: "Cyber security and ethical hacking labs",
    bannerCtaLabel: "Contact Us",
    roadmap: [
      {
        number: 1,
        titleMain: "Networking &",
        titleAccent: "Linux Basics",
        description: "Understand TCP/IP, DNS, HTTP, subnetting, firewalls, and essential Kali Linux command-line workflows for security professionals.",
      },
      {
        number: 2,
        titleMain: "Reconnaissance &",
        titleAccent: "Scanning",
        description: "Learn passive and active information gathering, footprinting, port scanning, enumeration, and service discovery techniques.",
      },
      {
        number: 3,
        titleMain: "Vulnerability",
        titleAccent: "Assessment",
        description: "Identify misconfigurations, weak credentials, and known CVEs using automated scanners and manual verification workflows.",
      },
      {
        number: 4,
        titleMain: "Web Application",
        titleAccent: "Security",
        description: "Explore OWASP Top 10 risks including SQL injection, XSS, CSRF, broken authentication, and secure remediation practices.",
      },
      {
        number: 5,
        titleMain: "Penetration Testing",
        titleAccent: "Labs",
        description: "Practice controlled exploitation, privilege escalation fundamentals, post-exploitation ethics, and professional security reporting.",
      },
      {
        number: 6,
        titleMain: "Portfolio &",
        titleAccent: "Career Launch",
        description: "Document lab write-ups, prepare for security interviews, and build readiness for Ethical Hacker, VAPT, and SOC Analyst roles.",
      },
    ],
    curriculumPrefix: "Ethical Hacking",
    curriculumSubtitle:
      "A structured overview of our Online Ethical Hacking & Cyber Security program covering networking, Linux, reconnaissance, VAPT, OWASP Top 10, and hands-on security labs.",
    stats: {
      duration: "20 Weeks",
      mode: "Online",
      liveSessions: "120+ Hrs",
      projects: "20+ Labs",
      supportNote: "+ Placement Support",
    },
    milestones: [
      {
        label: "Milestone 1 – Duration:",
        duration: "3 Weeks",
        meta: "Networking, Security Concepts & Linux • 9 Live Sessions • 4 Labs",
        description: "Build core networking and Linux skills so you understand how systems communicate and where security gaps emerge.",
        topics: [
          "OSI model, TCP/IP, DNS, HTTP/HTTPS & ports",
          "Cybersecurity fundamentals, CIA triad & ethical rules",
          "Kali Linux setup, CLI navigation & bash basics",
          "Setting up safe virtual labs for testing",
        ],
      },
      {
        label: "Milestone 2 – Duration:",
        duration: "4 Weeks",
        meta: "Footprinting, Reconnaissance & Scanning • 12 Live Sessions • 4 Labs",
        description: "Map target environments responsibly using OSINT techniques, network discovery, and service enumeration.",
        topics: [
          "Passive reconnaissance & OSINT workflows",
          "Active scanning & service fingerprinting with Nmap",
          "Enumeration techniques & attack-surface mapping",
          "Analyzing network traffic with Wireshark",
        ],
      },
      {
        label: "Milestone 3 – Duration:",
        duration: "4 Weeks",
        meta: "Vulnerability Assessment & System Security • 12 Live Sessions • 4 Labs",
        description: "Discover, prioritize, and document vulnerabilities across hosts, passwords, and network services.",
        topics: [
          "Vulnerability scanning workflows & CVE research",
          "Password security, hashing & brute-force defenses",
          "Wireless & local network security fundamentals",
          "Risk scoring & writing clear remediation plans",
        ],
      },
      {
        label: "Milestone 4 – Duration:",
        duration: "5 Weeks",
        meta: "Web Application Security & OWASP Top 10 • 15 Live Sessions • 5 Labs",
        description: "Test modern web applications against common vulnerabilities and learn how developers fix them securely.",
        topics: [
          "OWASP Top 10 overview & proxy interception basics",
          "SQL injection, XSS & CSRF testing in sandbox labs",
          "Authentication, session & access control flaws",
          "Secure coding & hardening recommendations",
        ],
      },
      {
        label: "Milestone 5 – Duration:",
        duration: "4 Weeks",
        meta: "Reporting, Defense & Career Readiness • 12 Live Sessions • 3 Labs",
        description: "Deliver professional pentest reports, learn SOC/defensive fundamentals, and prepare for cybersecurity careers.",
        topics: [
          "Executive & technical VAPT report writing",
          "Incident response, SIEM & defensive basics",
          "Capture-the-Flag (CTF) capstone challenge",
          "Resume prep, mock interviews & placement support",
        ],
      },
    ],
    tracks: sharedPricing,
    comparisonRows: makeComparisonRows(
      "20 Weeks",
      "120+ Hours",
      "160+ Hours",
      "Students, IT Professionals & Cybersecurity Enthusiasts",
      "Land a Full-Time Ethical Hacker or Security Analyst Role"
    ),
    faqs: [
      {
        question: "Who can join Online Ethical Hacking course?",
        answer: "This Online Ethical Hacking course is ideal for beginners, students, IT professionals, cybersecurity enthusiasts, and anyone who wants to learn how to protect systems and networks from cyber attacks.",
      },
      {
        question: "Do I need any experience for Ethical Hacking training?",
        answer: "No prior experience is required. We start with basics like networking, Linux fundamentals, and cybersecurity concepts, then move to advanced ethical hacking and penetration testing techniques.",
      },
      {
        question: "What will I learn in Ethical Hacking course online?",
        answer: "You will learn network security, penetration testing, vulnerability assessment, web application security, Kali Linux tools, password cracking, and real-world cyber attack prevention techniques.",
      },
      {
        question: "Is Ethical Hacking a good career option?",
        answer: "Yes, Ethical Hacking is a high-demand career in cybersecurity. Organizations need ethical hackers to secure their systems, prevent data breaches, and protect sensitive information from cyber threats.",
      },
      {
        question: "Will I work on real projects during training?",
        answer: "Yes, you will work on real-world scenarios such as penetration testing labs, vulnerability scanning, network security analysis, and simulated cyber attack environments for practical experience.",
      },
      {
        question: "Will I get a certificate after completion?",
        answer: "Yes, you will receive an Ethical Hacking certification after completing the course, which helps in job opportunities, freelancing, and building a strong cybersecurity career.",
      },
      {
        question: "Do you provide internship or job assistance?",
        answer: "Yes, we provide internship opportunities, resume building, interview preparation, and job assistance for roles like Ethical Hacker, Security Analyst, and Penetration Tester.",
      },
    ],
  },
};
