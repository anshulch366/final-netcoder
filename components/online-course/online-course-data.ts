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

export type OnlineMilestoneWeek = {
  label: string;
  titleMain: string;
  titleAccent: string;
  topics: string[];
};

export type OnlineMilestone = {
  label: string;
  duration: string;
  meta: string;
  description: string;
  topics: string[];
  weeks?: OnlineMilestoneWeek[];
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
  comparisonFeatureHeading?: string;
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
    heroTitleTop: "Online Data Science, Machine Learning & AI Training Program",
    heroTitleAccent: "Become A Data Scientist & AI Expert",
    heroDescription:
      "Build future-ready analytical and AI-powered skills with Netcoder Technology’s Online Data Science, Machine Learning & AI program. Learn Python, machine learning, artificial intelligence, Power BI, SQL, and predictive analytics through live online classes, practical projects, and hands-on industry-focused training from anywhere in India.",
    heroBullets: [
      "20-Week Structured Program",
      "1-on-1 Mentorship & Doubt Support",
      "20+ Real Industry Projects",
      "Placement & Certification Support",
    ],
    heroImage: "/site-images/machine-learning.webp",
    heroImageAlt: "Online Data Science & AI Course",
    highlightsPrefix: "Data Science & AI Course:",
    highlightsSubtitle: "Explore what makes this program industry-ready and future-focused.",
    highlights: [
      {
        icon: "cohort",
        title: "Cohort-Based Learning",
        description: "Learn with a group of like-minded learners in a structured environment where collaboration and peer learning accelerate your growth.",
        points: [
          "Work on real datasets with your cohort",
          "Learn through discussions and teamwork",
        ],
      },
      {
        icon: "projects",
        title: "Hands-On Projects",
        description: "Gain practical experience by working on real-world data science and AI projects that build your portfolio.",
        points: [
          "Build machine learning models",
          "Create AI-based applications",
        ],
      },
      {
        icon: "community",
        title: "Career Support",
        description: "Get complete support to start your career in Data Science and AI with confidence.",
        points: [
          "Resume building & mock interviews",
          "Placement support & job referrals",
        ],
      },
    ],
    bannerTitle: "Need Guidance To Start In Data Science & AI?",
    bannerDescription:
      "Build practical skills in Data Science, Machine Learning, and Artificial Intelligence with Netcoder Technology’s Online Data Science Mentorship Program. Learn Python, data analytics, machine learning, AI concepts, dashboards, and real-world data projects through live mentorship, practical assignments, and industry-focused learning designed for aspiring data professionals.",
    bannerImage: "/site-images/DataScience-BusinessAnalytics.webp",
    bannerImageAlt: "Data Science and AI learning",
    bannerCtaLabel: "Contact Us",
    roadmap: [
      {
        number: 1,
        titleMain: "Python",
        titleAccent: "Foundation",
        description: "Start your journey with Python programming, covering basics like variables, loops, functions, and data structures. Build a strong coding foundation required for data science and AI.",
      },
      {
        number: 2,
        titleMain: "Data Analysis",
        titleAccent: "& Visualization",
        description: "Learn how to clean, process, and analyze data using Pandas and NumPy. Create insightful visualizations using tools like Matplotlib and Seaborn.",
      },
      {
        number: 3,
        titleMain: "Statistics &",
        titleAccent: "Math For AI",
        description: "Understand key concepts like probability, distributions, and linear algebra that power machine learning algorithms and data-driven decision making.",
      },
      {
        number: 4,
        titleMain: "Machine Learning",
        titleAccent: "Models",
        description: "Build and train models like regression, classification, and clustering using Scikit-learn. Learn model evaluation and optimization techniques.",
      },
      {
        number: 5,
        titleMain: "Deep Learning &",
        titleAccent: "AI Applications",
        description: "Explore neural networks, NLP, and computer vision using TensorFlow and PyTorch. Build real-world AI applications and intelligent systems.",
      },
      {
        number: 6,
        titleMain: "Projects &",
        titleAccent: "Career Launch",
        description: "Work on industry-level projects, build your portfolio, prepare for interviews, and get ready for high-paying roles in Data Science & AI.",
      },
    ],
    curriculumPrefix: "Data Science & AI",
    curriculumSubtitle:
      "A complete overview of our Data Science & Artificial Intelligence program, covering Python, machine learning, deep learning, data analysis, AI models, real-world datasets, and industry-focused projects.",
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
        meta: "Python, Statistics & Data Fundamentals • 6 Live Sessions • 2 Projects • 2 Case Studies",
        description: "This milestone builds a strong foundation in Data Science and AI by introducing Python programming, statistics, and data handling concepts. Learners will understand how data is collected, processed, and analyzed to extract meaningful insights.",
        topics: [],
        weeks: [
          {
            label: "Week 1",
            titleMain: "Python Programming &",
            titleAccent: "Data Handling",
            topics: [
              "Introduction to Python & environment setup",
              "Variables, data types, loops & functions",
              "Working with files & datasets",
              "NumPy & Pandas basics",
              "Data cleaning & preprocessing",
            ],
          },
          {
            label: "Week 2",
            titleMain: "Statistics &",
            titleAccent: "Data Analysis",
            topics: [
              "Descriptive statistics (mean, median, mode)",
              "Probability fundamentals",
              "Data distribution & visualization",
              "Correlation & regression basics",
              "Exploratory Data Analysis (EDA)",
            ],
          },
        ],
      },
      {
        label: "Milestone 2 – Duration:",
        duration: "5 Weeks",
        meta: "Data Analysis, Visualization & SQL • 10 Live Sessions • 2 Projects",
        description: "This milestone focuses on analyzing real-world datasets using SQL, Python, and visualization tools. Learners will transform raw data into meaningful insights and dashboards.",
        topics: [],
        weeks: [
          {
            label: "Week 1",
            titleMain: "SQL &",
            titleAccent: "Database Management",
            topics: [
              "Introduction to databases & SQL",
              "CRUD operations (SELECT, INSERT, UPDATE)",
              "Joins, subqueries & aggregations",
              "Data extraction for analysis",
              "Working with large datasets",
            ],
          },
          {
            label: "Week 2",
            titleMain: "Data Visualization &",
            titleAccent: "Dashboarding",
            topics: [
              "Data visualization principles",
              "Matplotlib & Seaborn",
              "Power BI / Tableau basics",
              "Interactive dashboards",
              "Storytelling with data",
            ],
          },
        ],
      },
      {
        label: "Milestone 3 – Duration:",
        duration: "4 Weeks",
        meta: "Machine Learning Fundamentals • 12 Live Sessions",
        description: "This milestone introduces machine learning concepts including supervised and unsupervised learning. Learners will build models and understand how predictions and automation work.",
        topics: [],
        weeks: [
          {
            label: "Week 1",
            titleMain: "Supervised Learning &",
            titleAccent: "Regression",
            topics: [
              "Introduction to machine learning",
              "Linear & logistic regression",
              "Model training & evaluation",
              "Overfitting & underfitting",
              "Performance metrics",
            ],
          },
          {
            label: "Week 2",
            titleMain: "Unsupervised Learning &",
            titleAccent: "Clustering",
            topics: [
              "K-Means clustering",
              "Dimensionality reduction",
              "Feature engineering",
              "Model optimization",
              "Real-world ML applications",
            ],
          },
        ],
      },
      {
        label: "Milestone 4 – Duration:",
        duration: "4 Weeks",
        meta: "Artificial Intelligence & Deep Learning • 12 Live Sessions",
        description: "This milestone focuses on AI concepts including neural networks, deep learning, and real-world AI applications such as NLP and computer vision.",
        topics: [],
        weeks: [
          {
            label: "Week 1",
            titleMain: "Deep Learning &",
            titleAccent: "Neural Networks",
            topics: [
              "Introduction to neural networks",
              "Activation functions & layers",
              "TensorFlow / PyTorch basics",
              "Model training & tuning",
              "AI project implementation",
            ],
          },
          {
            label: "Week 2",
            titleMain: "NLP &",
            titleAccent: "Computer Vision",
            topics: [
              "Natural Language Processing basics",
              "Text classification & sentiment analysis",
              "Image processing fundamentals",
              "Object detection basics",
              "AI use cases & deployment",
            ],
          },
        ],
      },
      {
        label: "Milestone 5 – Duration:",
        duration: "2 Weeks",
        meta: "Deployment, Projects & Career Readiness • 6 Live Sessions",
        description: "This milestone focuses on deploying AI models, building portfolios, and preparing for careers in Data Science and AI roles.",
        topics: [],
        weeks: [
          {
            label: "Week 1",
            titleMain: "Model Deployment &",
            titleAccent: "MLOps",
            topics: [
              "Model deployment basics",
              "Flask / API integration",
              "Cloud deployment (AWS basics)",
              "Model monitoring & scaling",
              "Real-world deployment case study",
            ],
          },
          {
            label: "Week 2",
            titleMain: "Career Readiness &",
            titleAccent: "Portfolio",
            topics: [
              "Resume building for Data Science roles",
              "Portfolio projects & GitHub optimization",
              "Mock interviews & coding rounds",
              "LinkedIn optimization",
              "Job assistance & networking",
            ],
          },
        ],
      },
    ],
    tracks: {
      growth: {
        name: "Growth Track",
        subtitle: "Upskill in Data Science, Machine Learning & AI for Career & Freelancing Growth",
        originalPrice: "₹5,999 Per Month",
        price: "₹3,999 Per Month",
        taxNote: "Inclusive Of All Taxes",
        features: [
          "20 Weeks Data Science & AI Mentorship Program",
          "25+ Industry Projects & Certification",
          "Hands-on Python, SQL & Machine Learning",
        ],
      },
      career: {
        name: "Career Track",
        subtitle: "Become Job-Ready Data Scientist with AI Skills & Placement Support",
        originalPrice: "₹6,999 Per Month",
        price: "₹4,999 Per Month",
        taxNote: "Inclusive Of All Taxes",
        features: [
          "20 Weeks Advanced Data Science & AI Program",
          "30+ Real-World Projects & Capstone",
          "100% Placement Assistance",
        ],
      },
    },
    comparisonHeadingPrefix: "Choose Your",
    comparisonHeadingAccent: "Learning Track",
    comparisonFeatureHeading: "Program Features",
    faqHeading: "Frequently Asked Questions",
    faqDescription: "Find quick answers to common questions about our Data Science & AI training program, curriculum, and career opportunities.",
    comparisonRows: [
      { feature: "Primary Goal", growth: "Upskill for Career, Freelancing, Business & Marketing Growth", career: "Land a Full-Time Digital Marketing Job" },
      { feature: "Ideal For", growth: "Students, Business Owners, Freelancers & Professionals", career: "Students, Job Seekers & Career Switchers" },
      { feature: "Placement Support", growth: "Guidance & Mentorship Support", career: "Dedicated Placement Team" },
      { feature: "Job Guarantee", growth: "Not Included", career: "Included" },
      { feature: "Program Duration", growth: "20 Weeks", career: "20 Weeks" },
      { feature: "Hours of Learning", growth: "120+ Hours", career: "150+ Hours" },
      { feature: "1:1 Mock Interviews", growth: "1 Mock Interviews", career: "2 Mock Interviews" },
      { feature: "LOR from Company", growth: "Not Applicable", career: "Available" },
      { feature: "Learner Success Team", growth: "Included", career: "Included" },
      { feature: "Certification", growth: "Included", career: "Included" },
      { feature: "Program Fee", growth: "₹3,999 Per Month", career: "₹4,999 Per Month" },
    ],
    faqs: [
      {
        question: "Who Can Join Data Science & AI Course?",
        answer: "This course is ideal for beginners, graduates, and working professionals who want to build a career in Data Science, Artificial Intelligence, and Machine Learning.",
      },
      {
        question: "Do I Need A Strong Math Or Coding Background?",
        answer: "No, you don’t need advanced math or coding knowledge. We start from basics and gradually cover Python, statistics, and machine learning concepts in a simple way.",
      },
      {
        question: "What Technologies Will I Learn?",
        answer: "You will learn Python, NumPy, Pandas, Matplotlib, Machine Learning, Deep Learning, AI models, and tools like Jupyter Notebook and Scikit-learn.",
      },
      {
        question: "Will I Work On Real-World Data Projects?",
        answer: "Yes, you will work on real datasets like sales prediction, fraud detection, recommendation systems, and AI-based classification projects.",
      },
      {
        question: "Will I Get A Certificate After Completion?",
        answer: "Yes, you will receive a recognized certificate after completing the course, which helps in job applications and internships.",
      },
      {
        question: "Is There Internship Or Placement Support?",
        answer: "Yes, we provide internship opportunities, project-based learning, resume building, and placement assistance for eligible students.",
      },
    ],
  },

  "data-analytics-online": {
    slug: "data-analytics-online",
    heroTitleTop: "Online Data Analytics",
    heroTitleAccent: "Mentorship Training Program",
    heroDescription:
      "Build practical analytics and reporting skills through Netcoder Technology’s online Data Analytics training program. Learn Power BI, SQL, Excel, dashboard creation, reporting, and data visualization with live mentorship, practical assignments, and real-world projects from anywhere in India.",
    heroBullets: [
      "16-Week Structured Program",
      "1-on-1 Mentorship Support",
      "Real-World Data Projects",
      "Placement Assistance",
    ],
    heroImage: "/site-images/Data analysis-pana.webp",
    heroImageAlt: "Online Data Analytics Course",
    highlightsPrefix: "Data Analytics Course:",
    highlightsSubtitle: "Explore what this online data analytics course is powered with.",
    highlights: [
      {
        icon: "cohort",
        title: "Cohort-Based Coding",
        description: "Learn development in a collaborative cohort where you build, debug, and grow together.",
        points: [
          "Work on real-world coding projects with peers",
          "Learn faster through collaboration and teamwork",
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
    bannerTitle: "Need Guidance To Start In Data Analytics?",
    bannerDescription:
      "Learn practical data analysis and business intelligence skills with Netcoder Technology’s Online Data Analytics Mentorship Program. Get live guidance in Excel, SQL, Power BI, dashboards, reporting, and data visualization through practical assignments and real-world analytics projects designed for beginners and aspiring data professionals.",
    bannerImage: "/site-images/DataScience-BusinessAnalytics.webp",
    bannerImageAlt: "Data Analytics dashboards",
    bannerCtaLabel: "Contact Us",
    roadmap: [
      {
        number: 1,
        titleMain: "Data",
        titleAccent: "Fundamentals",
        description: "Understand the basics of data analytics, data types, and how data is used in real-world business decisions.",
      },
      {
        number: 2,
        titleMain: "Excel &",
        titleAccent: "Data Handling",
        description: "Learn Excel for data cleaning, analysis, and visualization using formulas, pivot tables, and charts.",
      },
      {
        number: 3,
        titleMain: "SQL",
        titleAccent: "For Data Analysis",
        description: "Master SQL to extract, filter, and analyze data from databases using real-world queries.",
      },
      {
        number: 4,
        titleMain: "Python",
        titleAccent: "Analytics",
        description: "Use Python libraries to analyze data, perform calculations, and automate data tasks efficiently.",
      },
      {
        number: 5,
        titleMain: "Data",
        titleAccent: "Visualization",
        description: "Create dashboards and reports using tools like Power BI and Tableau to present insights clearly.",
      },
      {
        number: 6,
        titleMain: "Projects &",
        titleAccent: "Placement",
        description: "Work on real-world projects, build your portfolio, and prepare for interviews to start your data analytics career.",
      },
    ],
    curriculumPrefix: "Data Analytics",
    curriculumSubtitle:
      "A complete overview of our Data Analytics program, covering data visualization, Excel, SQL, Power BI, Python, statistical analysis, dashboards, and real-world business insights projects.",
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
        meta: "Data Analytics Fundamentals & Tools • 6 Live Sessions • 2 Projects • 2 Case Studies",
        description: "This milestone builds a strong foundation in data analytics by covering basic concepts, data handling, and introduction to essential tools.",
        topics: [],
        weeks: [
          {
            label: "Week 1",
            titleMain: "Data Analytics",
            titleAccent: "Foundation",
            topics: [
              "Introduction to data analytics & lifecycle",
              "Types of data & data sources",
              "Basic statistics for data analysis",
              "Data cleaning & preprocessing basics",
              "Understanding business problems using data",
            ],
          },
          {
            label: "Week 2",
            titleMain: "Excel & Data",
            titleAccent: "Analysis",
            topics: [
              "Excel basics & formulas",
              "Data cleaning & formatting",
              "Pivot tables & charts",
              "Data visualization in Excel",
              "Real-world data analysis tasks",
            ],
          },
        ],
      },
      {
        label: "Milestone 2 – Duration:",
        duration: "4 Weeks",
        meta: "SQL & Database Management • 8 Live Sessions • 2 Projects",
        description: "Learn how to work with databases using SQL. Extract, filter, and analyze structured data to generate meaningful insights.",
        topics: [],
        weeks: [
          {
            label: "Week 1",
            titleMain: "SQL Basics &",
            titleAccent: "Queries",
            topics: [
              "Introduction to databases",
              "Basic SQL queries (SELECT, WHERE)",
              "Filtering and sorting data",
              "Aggregate functions",
              "Working with real datasets",
            ],
          },
          {
            label: "Week 2",
            titleMain: "Advanced SQL &",
            titleAccent: "Joins",
            topics: [
              "Joins (INNER, LEFT, RIGHT)",
              "Subqueries & nested queries",
              "Data grouping & aggregation",
              "Database design basics",
              "Real-world query practice",
            ],
          },
        ],
      },
      {
        label: "Milestone 3 – Duration:",
        duration: "4 Weeks",
        meta: "Python for Data Analysis • 10 Live Sessions",
        description: "Use Python to clean, process, and analyze data. Learn powerful libraries for efficient data handling.",
        topics: [],
        weeks: [
          {
            label: "Week 1",
            titleMain: "Python Basics &",
            titleAccent: "Data Handling",
            topics: [
              "Python fundamentals",
              "Working with datasets",
              "Data cleaning using pandas",
              "Handling missing data",
              "Basic data analysis",
            ],
          },
          {
            label: "Week 2",
            titleMain: "Data Analysis &",
            titleAccent: "Visualization",
            topics: [
              "Data visualization libraries",
              "Charts and graphs",
              "Exploratory data analysis",
              "Insights generation",
              "Mini projects",
            ],
          },
        ],
      },
      {
        label: "Milestone 4 – Duration:",
        duration: "3 Weeks",
        meta: "Power BI & Data Visualization • 8 Live Sessions",
        description: "Create powerful dashboards and visualize data insights using industry tools like Power BI.",
        topics: [],
        weeks: [
          {
            label: "Week 1",
            titleMain: "Power BI",
            titleAccent: "Basics",
            topics: [
              "Power BI interface & setup",
              "Data import & transformation",
              "Basic dashboard creation",
              "Charts & visuals",
              "Publishing reports",
            ],
          },
          {
            label: "Week 2",
            titleMain: "Advanced Dashboards &",
            titleAccent: "Insights",
            topics: [
              "Advanced visualizations",
              "DAX basics",
              "Interactive dashboards",
              "Business insights reporting",
              "Case study dashboards",
            ],
          },
        ],
      },
      {
        label: "Milestone 5 – Duration:",
        duration: "2 Weeks",
        meta: "Projects & Career Preparation • 6 Live Sessions",
        description: "Build your portfolio with real projects and prepare for job interviews in data analytics.",
        topics: [],
        weeks: [
          {
            label: "Week 1",
            titleMain: "Final Projects &",
            titleAccent: "Portfolio",
            topics: [
              "End-to-end data project",
              "Dashboard creation",
              "Case study documentation",
              "Portfolio building",
              "Project presentation",
            ],
          },
          {
            label: "Week 2",
            titleMain: "Career Support &",
            titleAccent: "Placement",
            topics: [
              "Resume & LinkedIn optimization",
              "Mock interviews",
              "Interview preparation",
              "Job assistance",
              "Career guidance",
            ],
          },
        ],
      },
    ],
    tracks: {
      growth: {
        name: "Growth Track",
        subtitle: "Perfect for beginners to build strong foundations in data analytics",
        originalPrice: "₹5,999 Per Month",
        price: "₹3,999 Per Month",
        taxNote: "Inclusive Of All Taxes",
        features: [
          "16 Weeks Data Analytics Program",
          "10+ Real-World Data Projects",
          "Live Classes + Recorded Access",
          "Excel, SQL & Python Training",
          "Mentor & Community Support",
          "Certification Included",
        ],
      },
      career: {
        name: "Career Track",
        subtitle: "Advanced job-focused program with placement support",
        originalPrice: "₹6,999 Per Month",
        price: "₹4,999 Per Month",
        taxNote: "Inclusive Of All Taxes",
        features: [
          "16 Weeks Advanced Program",
          "20+ Industry Projects & Case Studies",
          "Hands-on Dashboard & Analytics Tools",
          "1:1 Mentorship & Doubt Support",
          "Placement Assistance",
          "Interview Preparation & Portfolio",
        ],
      },
    },
    comparisonHeadingPrefix: "Choose Your",
    comparisonHeadingAccent: "Learning Track",
    comparisonFeatureHeading: "Program Features",
    faqHeading: "Frequently Asked Questions",
    faqDescription: "Find answers about our online Data Analytics training, live classes, Power BI and SQL tools, practical projects, certification, and flexible learning experience.",
    comparisonRows: [
      { feature: "Primary Goal", growth: "Upskill for Career, Freelancing, Business & Marketing Growth", career: "Land a Full-Time Digital Marketing Job" },
      { feature: "Ideal For", growth: "Students, Business Owners, Freelancers & Professionals", career: "Students, Job Seekers & Career Switchers" },
      { feature: "Placement Support", growth: "Guidance & Mentorship Support", career: "Dedicated Placement Team" },
      { feature: "Job Guarantee", growth: "Not Included", career: "Included" },
      { feature: "Program Duration", growth: "20 Weeks", career: "20 Weeks" },
      { feature: "Hours of Learning", growth: "120+ Hours", career: "150+ Hours" },
      { feature: "1:1 Mock Interviews", growth: "1 Mock Interviews", career: "2 Mock Interviews" },
      { feature: "LOR from Company", growth: "Not Applicable", career: "Available" },
      { feature: "Learner Success Team", growth: "Included", career: "Included" },
      { feature: "Certification", growth: "Included", career: "Included" },
      { feature: "Program Fee", growth: "₹3,999 Per Month", career: "₹4,999 Per Month" },
    ],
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
    heroTitleTop: "Online Digital Marketing",
    heroTitleAccent: "Mentorship Training Program",
    heroDescription:
      "Build practical digital marketing skills with Netcoder Technology’s Online Digital Marketing course. Learn SEO, social media marketing, Google Ads, Meta Ads, content marketing, branding, analytics, and performance marketing through live online classes, practical projects, and industry-focused mentorship from anywhere in India.",
    heroBullets: [
      "12-Week Structured Program",
      "Personal 1-on-1 Mentorship",
      "Real Client Projects",
      "Job Placement Support",
    ],
    heroImage: "/site-images/digital-marketing.webp",
    heroImageAlt: "Online Digital Marketing Training Program",
    highlightsPrefix: "Digital Marketing:",
    highlightsSubtitle: "Discover the key features that make this digital marketing course practical, interactive, and career-focused.",
    highlights: [
      {
        icon: "cohort",
        title: "Cohort-Based Coding",
        description: "Learn with a group of motivated learners through structured live sessions and guided mentorship.",
        points: [
          "Interactive live classes with your cohort",
          "Collaborate on assignments and discussions",
        ],
      },
      {
        icon: "projects",
        title: "On-The-Go Learning Modules",
        description: "Access easy-to-understand lessons and resources anytime to learn at your own pace.",
        points: [
          "Recorded sessions & downloadable content",
          "Learn anytime, anywhere on any device",
        ],
      },
      {
        icon: "community",
        title: "Peer-To-Peer Learning",
        description: "Grow faster by learning with others, sharing ideas, and solving problems together.",
        points: [
          "Group activities and peer feedback",
          "Learn from different perspectives",
        ],
      },
    ],
    bannerTitle: "Confused About How To Start In Digital Marketing?",
    bannerDescription:
      "Our Online Digital Marketing Mentorship Program is designed to guide beginners and aspiring marketers through practical SEO, content marketing, social media, and online growth strategies step by step.",
    bannerImage: "/site-images/social-media-marketing.webp",
    bannerImageAlt: "Digital marketing campaign strategy",
    bannerCtaLabel: "Contact Us",
    roadmap: [
      {
        number: 1,
        titleMain: "Digital Marketing",
        titleAccent: "Fundamentals",
        description: "Build a strong foundation by understanding core concepts like SEO, social media, content marketing, and paid ads. Learn how digital marketing works in real-world scenarios.",
      },
      {
        number: 2,
        titleMain: "Search Engine",
        titleAccent: "Optimization",
        description: "Master on-page and off-page SEO techniques. Learn keyword research, website optimization, and ranking strategies to drive organic traffic to websites.",
      },
      {
        number: 3,
        titleMain: "Social Media",
        titleAccent: "Marketing",
        description: "Learn to create engaging campaigns on platforms like Instagram, Facebook, and LinkedIn. Build brand awareness and generate leads through social media strategies.",
      },
      {
        number: 4,
        titleMain: "Paid Ads &",
        titleAccent: "Campaigns",
        description: "Run successful ad campaigns using Google Ads and Meta Ads. Understand targeting, budgeting, and performance tracking to maximize ROI.",
      },
      {
        number: 5,
        titleMain: "Content & Email",
        titleAccent: "Marketing",
        description: "Create high-converting content and email campaigns. Learn copywriting, automation tools, and strategies to nurture and convert leads.",
      },
      {
        number: 6,
        titleMain: "Live Projects &",
        titleAccent: "Placement",
        description: "Work on real-world projects, build your portfolio, and prepare for job interviews with expert guidance to kickstart your digital marketing career.",
      },
    ],
    curriculumPrefix: "Digital Marketing",
    curriculumSubtitle:
      "A detailed overview of our online digital marketing course, including all topics, case studies, projects, and more.",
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
        meta: "Digital Marketing Foundations & Website Setup • 6 Live Sessions • 2 Projects • 2 Case Studies",
        description: "This milestone helps you build a strong base in digital marketing by understanding core concepts, audience targeting, and creating your first website and landing pages.",
        topics: [],
        weeks: [
          {
            label: "Week 1",
            titleMain: "Digital Marketing",
            titleAccent: "Basics",
            topics: [
              "Introduction to digital marketing channels",
              "Understanding target audience & personas",
              "Marketing funnel & customer journey",
              "Basics of branding and positioning",
              "Introduction to AI tools in marketing",
            ],
          },
          {
            label: "Week 2",
            titleMain: "Website & Landing Page",
            titleAccent: "Creation",
            topics: [
              "Website structure & essential pages",
              "Introduction to WordPress / website builders",
              "Domain & hosting setup basics",
              "Designing high-converting landing pages",
              "User experience & call-to-action strategies",
            ],
          },
        ],
      },
      {
        label: "Milestone 2 – Duration:",
        duration: "4 Weeks",
        meta: "SEO & Organic Growth • 8 Live Sessions • 2 Projects",
        description: "Learn how to rank websites on search engines and drive organic traffic using modern SEO techniques and tools.",
        topics: [],
        weeks: [
          {
            label: "Week 1",
            titleMain: "SEO Basics &",
            titleAccent: "Keyword Research",
            topics: [
              "How search engines work",
              "Keyword research tools & techniques",
              "Search intent & keyword mapping",
              "Competitor analysis basics",
              "Content planning for SEO",
            ],
          },
          {
            label: "Week 2",
            titleMain: "On-Page & Technical",
            titleAccent: "SEO",
            topics: [
              "On-page optimization techniques",
              "Meta tags & headings structure",
              "Website speed optimization",
              "Technical SEO fundamentals",
              "SEO tools (Search Console, etc.)",
            ],
          },
        ],
      },
      {
        label: "Milestone 3 – Duration:",
        duration: "3 Weeks",
        meta: "Social Media & Content Marketing • 8 Live Sessions",
        description: "Master social media platforms and content strategies to build brand presence and engagement.",
        topics: [],
        weeks: [
          {
            label: "Week 1",
            titleMain: "Social Media",
            titleAccent: "Strategy",
            topics: [
              "Platform selection & audience targeting",
              "Content calendar planning",
              "Reels & short-form video strategy",
              "Engagement & growth techniques",
              "Brand building on social media",
            ],
          },
          {
            label: "Week 2",
            titleMain: "Content & Influencer",
            titleAccent: "Marketing",
            topics: [
              "Content writing & storytelling",
              "Influencer marketing basics",
              "Campaign planning & execution",
              "Performance tracking",
              "Affiliate marketing intro",
            ],
          },
        ],
      },
      {
        label: "Milestone 4 – Duration:",
        duration: "3 Weeks",
        meta: "Paid Ads & Performance Marketing • 10 Live Sessions",
        description: "Learn to run high-performing paid ad campaigns on Google and Meta platforms.",
        topics: [],
        weeks: [
          {
            label: "Week 1",
            titleMain: "Google Ads",
            titleAccent: "Setup",
            topics: [
              "Google Ads account setup",
              "Search campaign creation",
              "Keyword targeting & bidding",
              "Ad copywriting basics",
              "Performance tracking",
            ],
          },
          {
            label: "Week 2",
            titleMain: "Meta Ads &",
            titleAccent: "Optimization",
            topics: [
              "Facebook & Instagram ads setup",
              "Audience targeting strategies",
              "Creative & ad formats",
              "Pixel & tracking setup",
              "A/B testing campaigns",
            ],
          },
        ],
      },
      {
        label: "Milestone 5 – Duration:",
        duration: "2 Weeks",
        meta: "Analytics & Career Support • 6 Live Sessions",
        description: "Understand analytics, track performance, and prepare for a successful digital marketing career.",
        topics: [],
        weeks: [
          {
            label: "Week 1",
            titleMain: "Analytics &",
            titleAccent: "Tracking",
            topics: [
              "Google Analytics basics",
              "Tracking user behavior",
              "Conversion tracking setup",
              "Dashboard & reporting",
              "Data-driven decisions",
            ],
          },
          {
            label: "Week 2",
            titleMain: "Career &",
            titleAccent: "Placement",
            topics: [
              "Resume & portfolio building",
              "LinkedIn profile optimization",
              "Mock interviews",
              "Freelancing basics",
              "Job assistance support",
            ],
          },
        ],
      },
    ],
    tracks: {
      growth: {
        name: "Growth Track",
        subtitle: "Perfect for beginners, freelancers & business owners to grow digitally",
        originalPrice: "₹4,999 Per Month",
        price: "₹2,999 Per Month",
        taxNote: "Inclusive Of All Taxes",
        features: [
          "20 Weeks Digital Marketing Program",
          "15+ Real-World Projects",
          "Live Classes + Recorded Access",
          "Tools Training (SEO, Ads, AI)",
          "Community & Mentor Support",
          "Certification Included",
        ],
      },
      career: {
        name: "Career Track",
        subtitle: "Job-focused program with placement support & advanced training",
        originalPrice: "₹6,999 Per Month",
        price: "₹3,999 Per Month",
        taxNote: "Inclusive Of All Taxes",
        features: [
          "20 Weeks Advanced Program",
          "25+ Industry Projects & Case Studies",
          "Live Campaign Handling Experience",
          "1:1 Mentorship & Doubt Support",
          "100% Placement Assistance",
          "Interview Preparation & Portfolio",
        ],
      },
    },
    comparisonHeadingPrefix: "Choose Your",
    comparisonHeadingAccent: "Learning Track",
    comparisonFeatureHeading: "Program Features",
    faqHeading: "Frequently Asked Questions",
    faqDescription: "Get answers about our Online Digital Marketing Course, SEO training, Google Ads, social media marketing, and career opportunities in digital marketing.",
    comparisonRows: [
      { feature: "Primary Goal", growth: "Upskill for Career, Freelancing, Business & Marketing Growth", career: "Land a Full-Time Digital Marketing Job" },
      { feature: "Ideal For", growth: "Students, Business Owners, Freelancers & Professionals", career: "Students, Job Seekers & Career Switchers" },
      { feature: "Placement Support", growth: "Guidance & Mentorship Support", career: "Dedicated Placement Team" },
      { feature: "Job Guarantee", growth: "Not Included", career: "Included" },
      { feature: "Program Duration", growth: "20 Weeks", career: "20 Weeks" },
      { feature: "Hours of Learning", growth: "120+ Hours", career: "150+ Hours" },
      { feature: "1:1 Mock Interviews", growth: "1 Mock Interviews", career: "2 Mock Interviews" },
      { feature: "LOR from Company", growth: "Not Applicable", career: "Available" },
      { feature: "Learner Success Team", growth: "Included", career: "Included" },
      { feature: "Certification", growth: "Included", career: "Included" },
      { feature: "Program Fee", growth: "₹2,999 Per Month", career: "₹3,999 Per Month" },
    ],
    faqs: [
      {
        question: "Who Can Join Online Digital Marketing Course?",
        answer: "This Online Digital Marketing course is perfect for beginners, students, entrepreneurs, freelancers, and working professionals who want to build a career in digital marketing or grow their business online.",
      },
      {
        question: "Do I Need Any Experience For Digital Marketing Training?",
        answer: "No prior experience is required. We start from basics like SEO, social media marketing, and website fundamentals and move to advanced strategies like Google Ads and performance marketing.",
      },
      {
        question: "What Will You Learn In Digital Marketing Course Online?",
        answer: "You will learn SEO (Search Engine Optimization), Social Media Marketing (SMM), Google Ads (PPC), Email Marketing, Content Marketing, Affiliate Marketing, and Analytics tools like Google Analytics.",
      },
      {
        question: "Is Digital Marketing A Good Career Option?",
        answer: "Yes, Digital Marketing is one of the fastest-growing career fields. Every business needs online marketing experts to promote products, increase sales, and grow brand visibility.",
      },
      {
        question: "Will I Work On Real Projects During Training?",
        answer: "Yes, you will work on live projects such as SEO campaigns, social media page growth, Google Ads campaigns, and website marketing strategies for real experience.",
      },
      {
        question: "Will I Get A Certificate After Completion?",
        answer: "Yes, you will receive a completion certificate in Digital Marketing which can help you in job applications, freelancing, and internships.",
      },
      {
        question: "Do You Provide Internship Or Job Assistance?",
        answer: "Yes, we provide internship opportunities, resume building support, interview preparation, and job assistance in Digital Marketing roles.",
      },
    ],
  },

  "ethical-hacking-online": {
    slug: "ethical-hacking-online",
    heroTitleTop: "Online Ethical Hacking",
    heroTitleAccent: "Mentorship Program",
    heroDescription:
      "Build practical cyber security and ethical hacking skills with Netcoder Technology’s Online Ethical Hacking course. Learn penetration testing, Linux, network security, cyber defense techniques, and vulnerability assessment through live online classes, practical labs, and industry-focused training from anywhere in India.",
    heroBullets: [
      "20-Week Structured Program",
      "Hands-on Cyber Security Labs",
      "Real-Time Hacking Simulations",
      "Placement & Certification Support",
    ],
    heroImage: "/site-images/Cyber attack-pana.webp",
    heroImageAlt: "Online Ethical Hacking & Cyber Security Course",
    highlightsPrefix: "Ethical Hacking:",
    highlightsSubtitle: "Discover the key features that make this Ethical Hacking course practical, interactive, and career-focused.",
    highlights: [
      {
        icon: "cohort",
        title: "Hands-On Hacking Labs",
        description: "Practice real hacking techniques in a safe environment.",
        points: [
          "Live attack simulations",
          "Capture The Flag (CTF) challenges",
        ],
      },
      {
        icon: "projects",
        title: "Industry Tools & Techniques",
        description: "Work with tools used by security professionals.",
        points: [
          "Kali Linux, Metasploit",
          "Wireshark, Burp Suite",
        ],
      },
      {
        icon: "community",
        title: "Real-World Scenarios",
        description: "Understand real cyber attack cases.",
        points: [
          "Vulnerability assessment",
          "Security auditing",
        ],
      },
    ],
    bannerTitle: "Want To Become An Ethical Hacker?",
    bannerDescription:
      "Build practical cybersecurity and ethical hacking skills with Netcoder Technology’s Online Ethical Hacking Mentorship Program. Learn network security, penetration testing, Kali Linux, vulnerability assessment, and modern cyber defense techniques through live mentorship, practical assignments, and real-world security learning designed for aspiring cybersecurity professionals.",
    bannerImage: "/site-images/cyber-security.webp",
    bannerImageAlt: "Cyber security and ethical hacking labs",
    bannerCtaLabel: "Contact Us",
    roadmap: [
      {
        number: 1,
        titleMain: "Networking",
        titleAccent: "Fundamentals",
        description: "Learn how networks work, protocols, IP addressing, and security basics.",
      },
      {
        number: 2,
        titleMain: "System",
        titleAccent: "Security",
        description: "Understand operating systems, vulnerabilities, and system hardening.",
      },
      {
        number: 3,
        titleMain: "Ethical",
        titleAccent: "Hacking",
        description: "Learn penetration testing, scanning, and exploitation techniques.",
      },
      {
        number: 4,
        titleMain: "Web App",
        titleAccent: "Security",
        description: "Identify vulnerabilities like XSS, SQL Injection, CSRF.",
      },
      {
        number: 5,
        titleMain: "Advanced",
        titleAccent: "Security",
        description: "Work on real-world cyber attacks and defense strategies.",
      },
      {
        number: 6,
        titleMain: "Career",
        titleAccent: "Preparation",
        description: "Prepare for interviews, certifications, and job roles.",
      },
    ],
    curriculumPrefix: "Ethical Hacking",
    curriculumSubtitle:
      "A complete overview of our Ethical Hacking program, covering cybersecurity fundamentals, network security, penetration testing, vulnerability assessment, tools, and real-world security projects.",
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
        meta: "Networking & Cyber Security Basics • 6 Live Sessions • 2 Projects • 2 Case Studies",
        description: "This milestone builds a strong foundation in cyber security and networking by introducing core concepts such as network architecture, protocols, system security, and ethical hacking fundamentals. You will understand how systems communicate, how vulnerabilities arise, and how attackers think, setting the base for advanced penetration testing and security practices.",
        topics: [],
        weeks: [
          {
            label: "Week 1",
            titleMain: "Networking Fundamentals &",
            titleAccent: "Security Basics",
            topics: [
              "Introduction to Cyber Security & Ethical Hacking",
              "Types of Hackers (White Hat, Black Hat, Grey Hat)",
              "Networking Basics (LAN, WAN, TCP/IP, OSI Model)",
              "IP Addressing, DNS, DHCP & Ports",
              "Common Network Attacks (MITM, DoS, Phishing)",
            ],
          },
          {
            label: "Week 2",
            titleMain: "Linux &",
            titleAccent: "Hacking Environment",
            topics: [
              "Introduction to Linux for Hackers",
              "Kali Linux Installation & Setup",
              "Linux Commands & File System Navigation",
              "Setting up Virtual Lab (VirtualBox / VMware)",
              "Introduction to Ethical Hacking Tools",
            ],
          },
        ],
      },
      {
        label: "Milestone 2 – Duration:",
        duration: "5 Weeks",
        meta: "Ethical Hacking & Penetration Testing • 6 Live Sessions • 2 Projects",
        description: "This milestone introduces core ethical hacking techniques and penetration testing methodologies. You will learn how attackers gather information, scan systems, and identify vulnerabilities using industry-standard tools and techniques.",
        topics: [],
        weeks: [
          {
            label: "Week 1",
            titleMain: "Reconnaissance &",
            titleAccent: "Footprinting",
            topics: [
              "Passive & active reconnaissance techniques",
              "Information gathering using OSINT tools",
              "Domain, DNS & IP intelligence analysis",
              "Understanding attack surface mapping",
              "Target profiling techniques",
            ],
          },
          {
            label: "Week 2",
            titleMain: "Scanning &",
            titleAccent: "Vulnerability Analysis",
            topics: [
              "Network scanning using Nmap",
              "Identifying open ports & services",
              "Vulnerability scanning tools",
              "Analyzing system weaknesses",
              "Introduction to exploitation",
            ],
          },
        ],
      },
      {
        label: "Milestone 3 – Duration:",
        duration: "4 Weeks",
        meta: "Web Application Security • 12 Live Sessions",
        description: "This milestone focuses on web application security and common vulnerabilities. You will learn how attackers exploit websites and how to secure applications using best security practices.",
        topics: [],
        weeks: [
          {
            label: "Week 1",
            titleMain: "OWASP Top 10 &",
            titleAccent: "SQL Injection",
            topics: [
              "Understanding OWASP Top 10",
              "SQL injection attacks",
              "Database exploitation basics",
              "Input validation techniques",
              "Preventing SQL vulnerabilities",
            ],
          },
          {
            label: "Week 2",
            titleMain: "XSS, CSRF &",
            titleAccent: "Web Attacks",
            topics: [
              "Cross-Site Scripting (XSS)",
              "Cross-Site Request Forgery (CSRF)",
              "Session hijacking basics",
              "Client-side vulnerabilities",
              "Secure coding practices",
            ],
          },
        ],
      },
      {
        label: "Milestone 4 – Duration:",
        duration: "4 Weeks",
        meta: "Advanced Hacking Techniques • 12 Live Sessions",
        description: "This milestone dives into advanced ethical hacking techniques including exploitation, wireless attacks, and social engineering strategies used in real-world cyber attacks.",
        topics: [],
        weeks: [
          {
            label: "Week 1",
            titleMain: "Exploitation &",
            titleAccent: "Metasploit Framework",
            topics: [
              "Introduction to exploitation",
              "Working with Metasploit",
              "Payloads & reverse shells",
              "Privilege escalation basics",
              "Post-exploitation techniques",
            ],
          },
          {
            label: "Week 2",
            titleMain: "Wireless Hacking &",
            titleAccent: "Social Engineering",
            topics: [
              "Wi-Fi security vulnerabilities",
              "Password cracking techniques",
              "Wireless attack tools",
              "Social engineering attacks",
              "Human psychology in hacking",
            ],
          },
        ],
      },
      {
        label: "Milestone 5 – Duration:",
        duration: "2 Weeks",
        meta: "Security Analyst & Career Readiness • 6 Live Sessions",
        description: "This final milestone prepares you for real-world cyber security roles. You will learn threat analysis, incident response, and build your career profile for ethical hacking jobs.",
        topics: [],
        weeks: [
          {
            label: "Week 1",
            titleMain: "Security Monitoring &",
            titleAccent: "Incident Response",
            topics: [
              "Threat detection basics",
              "Incident response lifecycle",
              "Log analysis & monitoring",
              "SIEM introduction",
              "Security reporting",
            ],
          },
          {
            label: "Week 2",
            titleMain: "Career Preparation &",
            titleAccent: "Certifications",
            topics: [
              "Resume building",
              "Portfolio creation",
              "Mock interviews",
              "CEH & Security+ guidance",
              "Cyber security career roadmap",
            ],
          },
        ],
      },
    ],
    tracks: {
      growth: {
        name: "Growth Track",
        subtitle: "Perfect for beginners, freelancers & business owners to grow digitally",
        originalPrice: "₹4,999 Per Month",
        price: "₹2,999 Per Month",
        taxNote: "Inclusive Of All Taxes",
        features: [
          "20 Weeks Ethical Hacking Mentorship Program",
          "20+ Real-World Security Projects & Certification",
          "Hands-on Practice with Kali Linux & Tools",
          "Community Access & Expert Mentorship",
          "Bug Bounty & Freelancing Guidance",
        ],
      },
      career: {
        name: "Career Track",
        subtitle: "Job-focused program with placement support & advanced training",
        originalPrice: "₹6,999 Per Month",
        price: "₹3,999 Per Month",
        taxNote: "Inclusive Of All Taxes",
        features: [
          "20 Weeks Advanced Ethical Hacking Program",
          "30+ Industry-Level Projects & Certification",
          "100% Placement Assistance Program",
          "Advanced Penetration Testing Training",
          "Resume, LinkedIn & Interview Preparation",
        ],
      },
    },
    comparisonHeadingPrefix: "Choose Your",
    comparisonHeadingAccent: "Learning Track",
    faqHeading: "Frequently Asked Questions",
    faqDescription: "Get answers about our Online Ethical Hacking Course, cybersecurity training, penetration testing, network security, and career opportunities in ethical hacking.",
    comparisonRows: [
      { feature: "Primary Goal", growth: "Upskill for Career, Freelancing, Business & Marketing Growth", career: "Land a Full-Time Digital Marketing Job" },
      { feature: "Ideal For", growth: "Students, Business Owners, Freelancers & Professionals", career: "Students, Job Seekers & Career Switchers" },
      { feature: "Placement Support", growth: "Guidance & Mentorship Support", career: "Dedicated Placement Team" },
      { feature: "Job Guarantee", growth: "Not Included", career: "Included" },
      { feature: "Program Duration", growth: "20 Weeks", career: "20 Weeks" },
      { feature: "Hours of Learning", growth: "120+ Hours", career: "150+ Hours" },
      { feature: "1:1 Mock Interviews", growth: "1 Mock Interviews", career: "2 Mock Interviews" },
      { feature: "LOR from Company", growth: "Not Applicable", career: "Available" },
      { feature: "Learner Success Team", growth: "Included", career: "Included" },
      { feature: "Certification", growth: "Included", career: "Included" },
      { feature: "Program Fee", growth: "₹2,999 Per Month", career: "₹3,999 Per Month" },
    ],
    faqs: [
      {
        question: "Who Can Join Online Ethical Hacking Course?",
        answer: "This Online Ethical Hacking course is ideal for beginners, students, IT professionals, cybersecurity enthusiasts, and anyone who wants to learn how to protect systems and networks from cyber attacks.",
      },
      {
        question: "Do I Need Any Experience For Ethical Hacking Training?",
        answer: "No prior experience is required. We start with basics like networking, Linux fundamentals, and cybersecurity concepts, then move to advanced ethical hacking and penetration testing techniques.",
      },
      {
        question: "What Will You Learn In Ethical Hacking Course Online?",
        answer: "You will learn network security, penetration testing, vulnerability assessment, web application security, Kali Linux tools, password cracking, and real-world cyber attack prevention techniques.",
      },
      {
        question: "Is Ethical Hacking A Good Career Option?",
        answer: "Yes, Ethical Hacking is a high-demand career in cybersecurity. Organizations need ethical hackers to secure their systems, prevent data breaches, and protect sensitive information from cyber threats.",
      },
      {
        question: "Will I Work On Real Projects During Training?",
        answer: "Yes, you will work on real-world scenarios such as penetration testing labs, vulnerability scanning, network security analysis, and simulated cyber attack environments for practical experience.",
      },
      {
        question: "Will I Get A Certificate After Completion?",
        answer: "Yes, you will receive an Ethical Hacking certification after completing the course, which helps in job opportunities, freelancing, and building a strong cybersecurity career.",
      },
      {
        question: "Do You Provide Internship Or Job Assistance?",
        answer: "Yes, we provide internship opportunities, resume building, interview preparation, and job assistance for roles like Ethical Hacker, Security Analyst, and Penetration Tester.",
      },
    ],
  },
};
