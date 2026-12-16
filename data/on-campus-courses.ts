export type CampusProgram = {
  title: string;
  category: string;
  href: string;
  summary: string;
  topics: string[];
};

export const campusPrograms: CampusProgram[] = [
  {
    title: "Graphic Design",
    category: "Design & Multimedia",
    href: "/foundation-graphic",
    summary: "Build visual design skills through typography, branding, and creative software.",
    topics: ["Photoshop", "Illustrator", "Canva", "Typography"],
  },
  {
    title: "UI/UX Design",
    category: "Design & Multimedia",
    href: "/ui-ux",
    summary: "Explore user research, interface design, wireframing, and prototyping.",
    topics: ["UX Research", "Wireframes", "Prototyping", "Figma"],
  },
  {
    title: "Full-Stack Development",
    category: "Web & Software",
    href: "/fullstack-web-development",
    summary: "Learn frontend and backend foundations for modern web applications.",
    topics: ["HTML", "CSS", "JavaScript", "React", "Node.js", "MongoDB"],
  },
  {
    title: "Python",
    category: "Web & Software",
    href: "/courses/python",
    summary: "Start with Python fundamentals through interactive lessons and practice.",
    topics: ["Python basics", "Variables", "Control flow", "Functions"],
  },
  {
    title: "Digital Marketing",
    category: "Marketing & Analytics",
    href: "/digital-marketing",
    summary: "Explore search, advertising, content, and social media marketing.",
    topics: ["SEO", "Google Ads", "Meta Ads", "Content"],
  },
  {
    title: "Data Science & Machine Learning",
    category: "Marketing & Analytics",
    href: "/data-science-machine-learning",
    summary: "Study Python, analytics, machine learning, and data visualisation.",
    topics: ["Python", "SQL", "Power BI", "Machine learning"],
  },
  {
    title: "Data Analytics",
    category: "Marketing & Analytics",
    href: "/business-analytics",
    summary: "Build a foundation in data analysis, business intelligence, and reporting.",
    topics: ["Python", "SQL", "Excel", "Power BI"],
  },
  {
    title: "Ethical Hacking",
    category: "Cybersecurity",
    href: "/ethical-hacking",
    summary: "Explore Linux, network security, and penetration testing foundations.",
    topics: ["Linux", "Networking", "Security", "Testing"],
  },
  {
    title: "Cyber Security",
    category: "Cybersecurity",
    href: "/cyber-security",
    summary: "Learn core concepts for protecting systems, networks, and data.",
    topics: ["Linux", "Security basics", "Networks", "Threats"],
  },
];

export const technologyGroups = [
  { title: "Graphic design", course: "Graphic Design", href: "/foundation-graphic", items: ["Photoshop", "Illustrator", "Canva"] },
  { title: "UI/UX design", course: "UI/UX Design", href: "/ui-ux", items: ["Figma", "UX research", "Wireframes", "Prototyping"] },
  { title: "Web development", course: "Full-Stack Development", href: "/fullstack-web-development", items: ["HTML", "CSS", "JavaScript", "React.js", "Node.js", "MongoDB"] },
  { title: "Marketing", course: "Digital Marketing", href: "/digital-marketing", items: ["SEO", "Google Ads", "Meta Ads", "Social media"] },
  { title: "Data", course: "Data Science & Analytics", href: "/data-science-machine-learning", items: ["Python", "SQL", "Power BI", "Excel", "pandas", "NumPy"] },
  { title: "Cybersecurity", course: "Ethical Hacking", href: "/ethical-hacking", items: ["Linux", "Kali Linux", "Network security", "Penetration testing"] },
];
