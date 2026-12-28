import CourseLanding from "@/components/course/CourseLanding";

export const metadata = { title: "MERN Stack Development Course in Dharamshala", description: "" };

const courseHeading = "MERN Stack Development Course in Dharamshala";
const courseDescription = "MERN Stack Development is one of the most in-demand technologies in modern web development. Netcoder Technology’s MERN Stack Development Course in Dharamshala helps students and aspiring developers build practical frontend and backend development skills using modern JavaScript technologies. Our program is ideal for learners searching for professional MERN Stack Training in Himachal Pradesh with practical coding and live project experience. The training covers MongoDB, Express.js, React.js, Node.js, REST APIs, responsive web development, database management, and Git & GitHub through practical assignments and real-world projects. Students gain hands-on experience with modern full-stack technologies used in the software industry. Through practical coding and industry-focused mentorship, learners understand how modern web applications are developed and deployed using full-stack technologies. Netcoder Technology’s MERN Stack Training in Himachal Pradesh helps students build coding confidence and career-ready development skills for opportunities in web and software development.";
const courseImage = "/site-assets/images/mern-stack.webp";
const courseImageAlt = "MERN Stack";
const courseTopics = [
  {
    "title": "Introduction to Web Development HTML & CSS Basics",
    "detail": "Explore the evolution of the web and understand the core technologies like HTML, CSS, and JavaScript that build web applications.Learn to structure web pages with HTML elements and style them using CSS, including creating responsive designs for various devices."
  },
  {
    "title": "JavaScript Fundamentals",
    "detail": "Master the basics of JavaScript, including syntax, data types, control structures, loops, conditionals, and functions.Dive deeper into object-oriented programming, asynchronous JavaScript (callbacks, promises, async/await), and error handling techniques."
  },
  {
    "title": "Front-End Development with React.js",
    "detail": "Discover the basics of React, such as configuring the virtual DOM, JSX, and the environment.To create dynamic user interfaces, comprehend functional and class components, state, props, and component lifecycle.Use React Router to provide routing for single-page applications with Context API and Redux to manage application state."
  },
  {
    "title": "Back-End Development with Node.js and Express.js",
    "detail": "Set up the infrastructure, learn the essential modules, and write server-side JavaScript to get started with Node.js.Discover how to use Express.js to develop RESTful APIs, configure routing, and employ middleware functions.Use Mongoose to establish a connection to MongoDB, then manage the data for your application using CRUD activities."
  },
  {
    "title": "Full-Stack Integration",
    "detail": "Learn how to use Axios to make HTTP queries from the front end and how to use React to manage API answers. Create sign-up and login features, secure your application's routes, and use JSON Web Tokens (JWT) for user authentication. Discover full-stack application deployment techniques, such as putting MERN apps on cloud servers like AWS or Herok."
  },
  {
    "title": "Advanced Topics and Best Practices",
    "detail": "Learn to use debugging techniques and best practices to find and fix common mistakes in your code.Recognize the use of monitoring and logging in application development to keep track of mistakes and performance problems.Learn about caching techniques and other methods for speeding up and streamlining React apps.Learn how to ensure scalability and accessibility while deploying MERN apps to cloud platforms such as AWS and Heroku. Put security measures in place to shield your application from hacker attacks and weaknesses, such as data validation and API security."
  },
  {
    "title": "Capstone Project(Event Management System)",
    "detail": "Develop an event management system that allows users to create, manage, and promote events. Include features like event registration, ticket sales, and event analytics."
  }
];
const courseFaqs = [
  {
    "question": "What Makes MERN Stack Different From Traditional Web Development?",
    "answer": "MERN Stack uses modern JavaScript technologies like MongoDB, Express.js, React.js, and Node.js to build fast, scalable, and interactive web applications with both frontend and backend integration."
  },
  {
    "question": "Why Is React.js Important In MERN Stack Development?",
    "answer": "React.js helps developers create fast, dynamic, and reusable user interfaces, making modern web applications more interactive and user-friendly."
  },
  {
    "question": "Will I Build Real Full Stack Applications During Training?",
    "answer": "Yes, students work on practical web applications, REST APIs, database integration projects, and responsive frontend-backend development assignments for real-world experience."
  },
  {
    "question": "Is This Course Suitable For Beginners In Programming?",
    "answer": "Absolutely. The training starts from web development fundamentals and gradually moves towards advanced frontend and backend technologies used in MERN Stack development."
  },
  {
    "question": "What Career Opportunities Are Available After Learning MERN Stack?",
    "answer": "After completing this program, learners can explore opportunities in Full Stack Development, Frontend Development, Backend Development, Web Application Development, and Software Engineering roles."
  }
];

export default function CoursePage() {
  return <CourseLanding title={courseHeading} description={courseDescription} image={courseImage} imageAlt={courseImageAlt} topics={courseTopics} faqs={courseFaqs} slug="mern-stack" />;
}
