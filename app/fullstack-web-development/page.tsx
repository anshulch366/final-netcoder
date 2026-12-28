import CourseLanding from "@/components/course/CourseLanding";

export const metadata = { title: "MERN & Full Stack Development Training in Dharamshala, Kangra, H.P. | Netcoder Technology", description: "" };

const courseHeading = "MERN & Full Stack Development Training in Dharamshala, Kangra, H.P. | Netcoder Technology";
const courseDescription = "Full Stack Web Development has become one of the most in-demand career skills in today’s software and technology industry. Netcoder Technology’s Full Stack Web Development course in Dharamshala is designed to help students, aspiring developers, and IT learners build practical frontend and backend development skills required for modern web applications. The training program covers HTML, CSS, JavaScript, React.js, Node.js, Express.js, MongoDB, APIs, responsive design, Git & GitHub, and database management through practical assignments and real-world development projects. Students gain hands-on experience building dynamic websites and full-stack web applications using industry-standard technologies. With project-based learning, coding practice, and expert mentorship, this program helps learners build industry-ready skills for careers in web development, software engineering, frontend development, backend development, and MERN Stack development across Dharamshala, Himachal Pradesh, and beyond.";
const courseImage = "/site-assets/images/full-stact-development.webp";
const courseImageAlt = "Full Stack Develoment";
const courseTopics = [
  {
    "title": "Introduction to Web Development",
    "detail": "Students who take Introduction to Web Development are introduced to HTML, CSS, and client-server architecture. They get hands-on experience creating static web pages and learn about the data flow between clients and servers. This introductory session lays the groundwork for a more thorough examination of web development concepts and procedures.."
  },
  {
    "title": "Front-End Development",
    "detail": "Front-End Development introduces students to JavaScript for dynamic webpage functionalities and DOM manipulation. They explore responsive design principles for seamless user experiences across devices and harness CSS frameworks like Bootstrap for efficient styling and layout creation."
  },
  {
    "title": "Advanced Front-End Development",
    "detail": "JavaScript frameworks such as React.js and Vue.js, which emphasize component-based architecture for scalable applications, are introduced in Advanced Front-End Development. Students learn how to handle data effectively in intricate web interfaces by delving into state management with Redux or Vuex. This session offers learners with crucial tools and concepts for advanced front-end development."
  },
  {
    "title": "Back-End Development Basics",
    "detail": "Node.js and Express.js are introduced in Back-End Development Basics as tools for developing server-side applications and creating RESTful APIs. By efficiently managing HTTP requests and responses, students lay the groundwork for future back-end development of online applications."
  },
  {
    "title": "Database Management",
    "detail": "Students learn about SQL and NoSQL databases through Database Management, with a focus on MongoDB's scalability and flexibility. They become proficient in Mongoose CRUD operations, which streamline data administration and interaction in MongoDB databases. This curriculum gives students the fundamental database skills they need to construct reliable back-end systems for web applications."
  },
  {
    "title": "Authentication and Authorization",
    "detail": "Role-based access control, user authentication implementation, and security best practices are all included in authentication and authorization. Pupils gain knowledge about user access management, web application security, and effective vulnerability mitigation. For online applications to guarantee the security and integrity of data, this module is essential."
  },
  {
    "title": "Deployment and DevOps",
    "detail": "Git version control, AWS and Heroku deployment methodologies, and CI/CD pipelines for software delivery automation are all included in the deployment and DevOps domain. Students gain knowledge about how to guarantee continuous integration and deployment of web applications, work together productively with version control, and expedite application deployment. Learning the deployment and DevOps techniques that are critical to contemporary web development workflows requires completion of this lesson."
  },
  {
    "title": "Advanced Topics",
    "detail": "Advanced Topics explores testing, debugging, and optimizing performance in web development, alongside implementing websockets for real-time communication. Students master techniques to ensure code reliability, enhance application speed, and enable dynamic interactions, crucial for advanced web development projects."
  },
  {
    "title": "Project Work (Personal Budget Tracker)",
    "detail": "Create a budget tracking tool where users can input their income and expenses and track their spending over time. Include features like categorizing expenses, setting budget limits, and generating reports."
  }
];
const courseFaqs = [
  {
    "question": "Will I Build Real Websites During This Full Stack Course?",
    "answer": "Yes, students work on responsive websites, dynamic web applications, APIs, and full-stack development projects for practical coding experience."
  },
  {
    "question": "Which Technologies Are Covered In This Training Program?",
    "answer": "The course covers HTML, CSS, JavaScript, React.js, Node.js, Express.js, MongoDB, APIs, Git & GitHub, and responsive web development concepts."
  },
  {
    "question": "Is This Course Suitable For Beginners Interested In Web Development?",
    "answer": "Absolutely. The program is designed for beginners, students, and aspiring developers who want to learn modern frontend and backend web technologies from scratch."
  },
  {
    "question": "Can This Course Help Me Start Freelancing Or Web Projects?",
    "answer": "Yes, learners develop practical development and project-building skills useful for freelancing, startup projects, portfolio development, and client-based web solutions."
  },
  {
    "question": "What Makes Netcoder’s Full Stack Training Different In Dharamshala?",
    "answer": "Netcoder Technology focuses on practical coding, real-world projects, MERN Stack technologies, mentorship, and industry-oriented development skills to help learners become job-ready developers."
  }
];

export default function CoursePage() {
  return <CourseLanding title={courseHeading} description={courseDescription} image={courseImage} imageAlt={courseImageAlt} topics={courseTopics} faqs={courseFaqs} slug="fullstack-web-development" />;
}
