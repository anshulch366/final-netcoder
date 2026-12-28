import { CampaignIcon, CodeBlocksIcon, PsychologyIcon, QueryStatsIcon, ShieldLockIcon } from "./AcademyIcons";

export const CAREER_DOMAINS: Array<{
  title: string;
  desc: string;
  skills: string[];
  courseId: string;
  Icon: typeof CampaignIcon;
}> = [
  {
    title: "Full Stack Development",
    desc: "Build complete web applications, from responsive interfaces to APIs and databases. Learn to ship projects that work in the real world.",
    skills: ["React & Next.js", "Backend APIs", "Databases"],
    courseId: "web-development",
    Icon: CodeBlocksIcon,
  },
  {
    title: "Data Science & Analytics",
    desc: "Turn raw data into useful insights with Python, SQL, and dashboards. Practice analysis and prediction on real datasets.",
    skills: ["Python & SQL", "Power BI", "Machine Learning"],
    courseId: "data-science",
    Icon: QueryStatsIcon,
  },
  {
    title: "Cyber Security",
    desc: "Understand how systems are attacked and defended. Work through hands-on labs covering network security, testing, and incident response.",
    skills: ["Ethical Hacking", "VAPT", "SOC Basics"],
    courseId: "cyber-security",
    Icon: ShieldLockIcon,
  },
  {
    title: "Digital Marketing",
    desc: "Plan and run campaigns that help businesses reach the right people. Learn search, paid ads, and performance measurement.",
    skills: ["SEO", "Google & Meta Ads", "Analytics"],
    courseId: "digital-marketing",
    Icon: CampaignIcon,
  },
  {
    title: "AI & Automation",
    desc: "Create practical AI tools with Python, language models, and automated workflows. Build projects that solve specific business problems.",
    skills: ["Python", "LLM Apps", "Automation"],
    courseId: "python-programming",
    Icon: PsychologyIcon,
  },
];

export const MENTORSHIP_PROGRAMS = [
  {
    label: "Full Stack + AI",
    title: "Full Stack Development with AI Engineering",
    description: "Build modern web applications with React, Next.js, backend APIs, databases, and practical AI features.",
    outcomes: ["Mentor-led sessions", "Portfolio projects", "Interview preparation"],
    duration: "24-week track",
    href: "/fullstack-web-development",
  },
  {
    label: "Data & Analytics",
    title: "Data Science & Business Analytics",
    description: "Learn to work with Python, SQL, dashboards, and real datasets through guided analysis projects.",
    outcomes: ["Python and SQL", "Business dashboards", "Project reviews"],
    duration: "Mentored learning track",
    href: "/data-science-online",
  },
  {
    label: "Digital Marketing",
    title: "Digital Marketing",
    description: "Plan and measure campaigns across search, social, and performance channels with hands-on practice.",
    outcomes: ["SEO and content", "Google and Meta Ads", "Campaign analytics"],
    duration: "Mentored learning track",
    href: "/digital-marketing-online",
  },
  {
    label: "Cyber Security",
    title: "Cyber Security & Ethical Hacking",
    description: "Build a foundation in network security, vulnerability testing, and defensive security workflows.",
    outcomes: ["Guided security labs", "Vulnerability testing", "SOC fundamentals"],
    duration: "Mentored learning track",
    href: "/cyber-security",
  },
  {
    label: "Design",
    title: "Graphic, Web & UI/UX Design",
    description: "Practice visual design, web layouts, and user experience through critiques and portfolio projects.",
    outcomes: ["Design fundamentals", "Web and UI practice", "Portfolio feedback"],
    duration: "Mentored learning track",
    href: "/graphic-and-web-designing",
  },
];

export const QUIZ_DOMAINS = [
  {
    label: "Build products people use",
    program: "Full Stack Development with AI Engineering",
    href: "/fullstack-web-development",
    resultCopy: "You like turning ideas into working products. This track takes you from your first component to a deployed app with AI features.",
    outcomes: ["Mentor-led build sprints", "Portfolio-ready projects", "Interview preparation"],
  },
  {
    label: "Make sense of messy data",
    program: "Data Science & Business Analytics",
    href: "/data-science-online",
    resultCopy: "You enjoy spotting patterns and explaining what they mean. This track pairs Python and SQL with dashboards and real datasets.",
    outcomes: ["Python, SQL and dashboards", "Real dataset projects", "Business storytelling"],
  },
  {
    label: "Defend systems from attacks",
    program: "Cyber Security & Ethical Hacking",
    href: "/cyber-security",
    resultCopy: "You want to understand how systems break and how to protect them. This track is built around hands-on labs and defensive workflows.",
    outcomes: ["Guided security labs", "Vulnerability testing", "SOC fundamentals"],
  },
  {
    label: "Grow brands with campaigns",
    program: "Digital Marketing",
    href: "/digital-marketing-online",
    resultCopy: "You like connecting products with the right audience. This track covers search, paid social, and the numbers behind every campaign.",
    outcomes: ["SEO and content strategy", "Google and Meta Ads", "Campaign analytics"],
  },
  {
    label: "Design experiences people love",
    program: "Graphic, Web & UI/UX Design",
    href: "/graphic-and-web-designing",
    resultCopy: "You notice the details others miss. This track sharpens visual craft, web layouts, and user experience through real critiques.",
    outcomes: ["UI/UX fundamentals", "Design critiques", "Case-study portfolio"],
  },
];

export const QUIZ_FORMATS = [
  "Live online cohort",
  "Dharamshala campus",
  "Mentor-guided, self-paced",
];

export const QUIZ_TIMES = [
  "5–8 hours / week",
  "10–15 hours / week",
  "20+ hours / week",
];

export const REVIEWS = [
  {
    track: "Full Stack AI",
    quote:
      "Netcoder offers an exceptional learning experience with a relevant curriculum tailored for the current tech landscape. One-on-one code reviews helped me ship my portfolio.",
    name: "Sahil Sandhu",
    role: "Software Engineer",
    image: "/images/academy/founder-nitin.webp",
  },
  {
    track: "Data Science",
    quote:
      "I trained in web development and data science here. The mentors have over 10 years of industry experience and explain every concept from first principles.",
    name: "Samar Verma",
    role: "Data Analyst",
    image: "/images/academy/mentor-sandeep.webp",
  },
  {
    track: "Digital Marketing",
    quote:
      "Hands-on experience with SEO, Google Ads, and performance analytics made all the difference. I went from zero ad experience to managing live client campaigns.",
    name: "Shivani Sharma",
    role: "Performance Marketer",
    image: "/images/academy/mentor-pallavi.webp",
  },
  {
    track: "UI/UX & Design",
    quote:
      "Personal attention in every session and practical design critiques helped me build a strong case study portfolio and land my first product design internship.",
    name: "Ritu Meena",
    role: "Product Designer",
    image: "/images/academy/alumni-ananya.webp",
  },
];

export const ALUMNI_STORIES = [
  {
    name: "Ananya Thakur",
    before: "B.Tech Graduate",
    role: "Frontend Developer",
    company: "Razorpay",
    quote: "Transitioned from college projects to shipping production React apps in 24 weeks.",
    image: "/images/academy/alumni-ananya.webp",
  },
  {
    name: "Rohan Katoch",
    before: "Operations Associate",
    role: "Data Analyst",
    company: "Swiggy",
    quote: "Built 12 SQL and Power BI dashboards with mentor critiques before placement.",
    image: "/images/academy/mentor-sandeep.webp",
  },
  {
    name: "Meera Rana",
    before: "Content Freelancer",
    role: "Growth Lead",
    company: "Nykaa",
    quote: "Managed real Meta and Google ad budgets during Netcoder’s live growth sprint.",
    image: "/images/academy/alumni-meera.webp",
  },
  {
    name: "Karan Dogra",
    before: "IT Support Trainee",
    role: "SOC Analyst",
    company: "Infosys",
    quote: "Hands-on OWASP and SIEM security labs turned theory into daily job confidence.",
    image: "/images/academy/alumni-karan.webp",
  },
];

export const MENTORS = [
  {
    avatar: "/images/academy/founder-nitin.webp",
    name: "Nitin Kapoor",
    role: "Founder & Principal Architect",
    specialty: "Full Stack & AI Architecture",
    experience: "11+ yrs",
    exp: "Full Stack & AI Architecture · 11+ yrs",
  },
  {
    avatar: "/images/academy/mentor-pallavi.webp",
    name: "Pallavi Chandra",
    role: "Lead Data Mentor",
    specialty: "Data Science & ML",
    experience: "9+ yrs",
    exp: "Data Science & ML Lead · 9+ yrs",
  },
  {
    avatar: "/images/academy/mentor-sandeep.webp",
    name: "Sandeep Bhati",
    role: "Growth Strategy Lead",
    specialty: "Performance Marketing",
    experience: "8+ yrs",
    exp: "Performance Marketing · 8+ yrs",
  },
  {
    avatar: "/images/academy/mentor-ayushi.webp",
    name: "Ayushi Jain",
    role: "Security Lead",
    specialty: "Cyber Security & SOC",
    experience: "8+ yrs",
    exp: "Cyber Security & SOC · 8+ yrs",
  },
];

