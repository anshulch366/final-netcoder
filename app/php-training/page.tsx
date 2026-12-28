import CourseLanding from "@/components/course/CourseLanding";

export const metadata = { title: "PHP Training Course in Dharamshala | Netcoder Technology", description: "Join Netcoder Technology’s PHP Training Course in Dharamshala to learn PHP, MySQL, PHP frameworks, REST APIs, and dynamic web application development with live projects." };

const courseHeading = "PHP Training Course in Dharamshala | Netcoder Technology";
const courseDescription = "PHP is one of the most popular technologies for backend and dynamic website development. Netcoder Technology’s PHP Training Course in Dharamshala is designed for students and aspiring developers who want practical skills in backend programming and modern web development. Our program is ideal for learners searching for professional PHP Training in Himachal Pradesh with live project experience and practical coding exposure. The training covers PHP programming, MySQL database management, backend development, APIs, dynamic website development, form handling, authentication systems, and Git & GitHub through practical assignments and real-world projects. Students gain hands-on experience with modern backend technologies used in the software industry. Through practical coding and industry-focused mentorship, learners understand how modern websites and web applications are developed and managed using backend technologies. Netcoder Technology’s PHP Training in Himachal Pradesh helps students build coding confidence and career-ready skills for opportunities in web development and backend programming.";
const courseImage = "/site-assets/images/php.webp";
const courseImageAlt = "php Training";
const courseTopics = [
  {
    "title": "Introduction to PHP",
    "detail": "The foundations of server-side scripting and configuring development environments are covered in this module. Participants gain knowledge of PHP syntax, loops and if statements as control structures, and how to organize code using includes and functions."
  },
  {
    "title": "PHP and Web Forms",
    "detail": "This module covers validation, sanitization, and security procedures with an emphasis on utilizing PHP to handle form input efficiently. Superglobal arrays ($_GET, $_POST, and $_REQUEST) are used by participants to get and process data. Furthermore, they learn how to safely upload files by utilizing PHP features."
  },
  {
    "title": "PHP and Databases",
    "detail": "Participants acquire expertise in CRUD operations and prepared statements for secure data administration, with a focus on SQL injection avoidance, as well as MySQL database integration with PHP."
  },
  {
    "title": "Object-Oriented PHP",
    "detail": "Classes, objects, methods, and properties are all covered in this module's exploration of the fundamentals of object-oriented programming. In addition to practicing design patterns in PHP, participants study inheritance, encapsulation, and polymorphism, which promotes modular and reusable code structures."
  },
  {
    "title": "PHP Frameworks",
    "detail": "This lesson emphasizes MVC design for scalable web development and introduces well-known PHP frameworks like PHP framework, Symfony, and CodeIgniter. Using PHP framework or another framework of their choice, participants learn how to create reliable web apps and how to set up authentication and authorization systems for safe user interactions."
  },
  {
    "title": "Advanced PHP Topics",
    "detail": "Error management, RESTful and SOAP API integration, and security protocols are covered in detail by the participants. Along with learning performance optimization strategies, they complete a dynamic web application project at the end of the course, putting their extensive PHP knowledge to use in practical situations."
  },
  {
    "title": "project Work (Personal Blog)",
    "detail": "Provide a personal blog website where people may sign up, safely log in, and do CRUD tasks related to blog entries. To reinforce key web development ideas, use MySQL for database interactions, PHP for user authentication, and form handling for post management."
  }
];
const courseFaqs = [
  {
    "question": "Why Is PHP Still Popular In Web Development?",
    "answer": "PHP is widely used for dynamic websites, backend systems, CMS platforms, and web applications because it is flexible, powerful, and supported by many modern web technologies."
  },
  {
    "question": "Will I Learn How Websites Connect With Databases?",
    "answer": "Yes, students learn how PHP works with MySQL databases to manage user data, authentication systems, forms, and dynamic web applications."
  },
  {
    "question": "Are Practical Website Projects Included In Training?",
    "answer": "Absolutely. Students work on live website projects, backend modules, database-driven applications, and real-world coding assignments for practical experience."
  },
  {
    "question": "Is PHP Good For Beginners In Programming?",
    "answer": "Yes, PHP is considered beginner-friendly and helps students understand backend programming, server-side logic, and dynamic website development concepts."
  },
  {
    "question": "What Career Opportunities Are Available After Learning PHP?",
    "answer": "After completing this program, learners can explore opportunities in PHP Development, Backend Development, Web Application Development, Full Stack Development, and Freelance Website Development."
  }
];

export default function CoursePage() {
  return <CourseLanding title={courseHeading} description={courseDescription} image={courseImage} imageAlt={courseImageAlt} topics={courseTopics} faqs={courseFaqs} slug="php-training" />;
}
