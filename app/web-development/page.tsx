import CourseLanding from "@/components/course/CourseLanding";

export const metadata = { title: "Web Development Course in Dharamshala | Web Developer Training", description: "" };

const courseHeading = "Web Development Course in Dharamshala | Web Developer Training";
const courseDescription = "Web development powers modern websites, business platforms, and web applications used every day. Netcoder Technology’s Web Development Course in Dharamshala is designed for students, beginners, and aspiring developers who want practical skills in creating responsive and dynamic websites. The training covers HTML, CSS, JavaScript, Responsive Web Development, Frontend Development, Backend Basics, Database Integration, APIs, and Full Stack Web Concepts through practical coding assignments and live projects. Students gain hands-on experience building real websites and interactive web applications using modern development practices. Netcoder Technology’s Web Development Training in Himachal Pradesh helps learners build strong coding foundations, development confidence, and practical skills for opportunities in frontend development, backend development, full-stack development, freelancing, and modern IT industries.";
const courseImage = "/site-assets/images/web-designing.webp";
const courseImageAlt = "Web Designing";
const courseTopics = [
  {
    "title": "Introduction to Web Development",
    "detail": "The first two weeks cover the fundamentals of web development, including an introduction to HTML, CSS, and JavaScript as well as a summary of the internet. After that, students set up their development environment, use code editors and browser developer tools, and learn version control with Git and GitHub."
  },
  {
    "title": "Front-End Development",
    "detail": "The foundations of HTML and CSS, including syntax, organization, and layout strategies like Flexbox and Grid, are covered in weeks three and four. Next, using media queries and mobile-first approaches, students investigate responsive web design and make sure it works on a variety of devices and browsers."
  },
  {
    "title": "JavaScript and Front-End Frameworks",
    "detail": "The sixth and seventh weeks are devoted to the fundamentals of JavaScript, including syntax, variables, functions, loops, and DOM manipulation. The next step is for students to investigate JavaScript libraries such as jQuery and study the foundations of front-end frameworks like Angular, Vue, and React, including how to create Single Page Applications (SPAs)."
  },
  {
    "title": "Back-End Development",
    "detail": "In weeks nine and ten, the fundamentals of server-side programming are covered, along with back-end development using Express and Node.js and an understanding of HTTP requests and replies. After that, students investigate databases, contrasting SQL and NoSQL, and gain experience with MySQL and MongoDB in addition to developing and utilizing RESTful APIs."
  },
  {
    "title": "Full-Stack Development",
    "detail": "Building a full-stack application, integrating front-end and back-end services, and controlling state and data flow are the main topics of weeks twelve and thirteen. Next, the students study web hosting and deployment, applying Continuous Integration and Deployment (CI/CD) techniques, and deploying apps to cloud services like Heroku or AWS."
  },
  {
    "title": "Project and Portfolio Development",
    "detail": "Planning, organizing, and carrying out a full-stack project—which includes testing and debugging—take up weeks fourteen and fifteen. After that, the students concentrate on developing an online portfolio website, exhibiting their projects and abilities, and getting ready for freelance work and job interviews."
  },
  {
    "title": "Advanced Topics and Trends",
    "detail": "Week sixteen explores the latest web technologies and trends, including an introduction to Progressive Web Apps (PWAs), WebAssembly, and Server-Side Rendering (SSR). Students gain insights into cutting-edge developments and how they impact modern web development practices."
  }
];
const courseFaqs = [
  {
    "question": "What Is The Difference Between Web Designing & Web Development?",
    "answer": "Web Designing focuses on the visual appearance and layout of a website, while Web Development focuses on coding, functionality, databases, and interactive features of websites and web applications."
  },
  {
    "question": "Will I Learn Both Frontend And Backend Development?",
    "answer": "Yes. The training introduces students to frontend development concepts along with backend basics, databases, APIs, and dynamic website functionality."
  },
  {
    "question": "Are Real Coding Projects Included In This Training?",
    "answer": "Absolutely. Students work on responsive websites, interactive pages, dynamic website projects, and practical coding assignments for real-world experience."
  },
  {
    "question": "Is Web Development A Good Career Option Today?",
    "answer": "Yes. Businesses, startups, and organizations continuously need skilled web developers for websites, applications, ecommerce platforms, and digital services."
  },
  {
    "question": "What Opportunities Can I Explore After This Course?",
    "answer": "After completing the course, learners can explore opportunities in Frontend Development, Backend Development, Full Stack Development, Website Development, Freelancing, and Software Development industries."
  }
];

export default function CoursePage() {
  return <CourseLanding title={courseHeading} description={courseDescription} image={courseImage} imageAlt={courseImageAlt} topics={courseTopics} faqs={courseFaqs} slug="web-development" />;
}
