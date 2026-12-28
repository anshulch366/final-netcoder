import CourseLanding from "@/components/course/CourseLanding";

export const metadata = { title: "Web Designing Course in Dharamshala | Web Design Training", description: "" };

const courseHeading = "Web Designing Course in Dharamshala | Web Design Training";
const courseDescription = "A professionally designed website is one of the most important parts of any modern business or digital brand. Netcoder Technology’s Web Designing Course in Dharamshala is designed for students, creative learners, freelancers, and beginners who want to learn how visually attractive and responsive websites are created for real businesses and users. This practical training program focuses on both creativity and technical implementation. Students learn how websites are structured, styled, optimized for mobile devices, and designed for better user experience. The course covers HTML, CSS, Responsive Web Design, Bootstrap, Website Layout Design, User Interface Concepts, Landing Page Design, Mobile-Friendly Design, and Modern Frontend Design Techniques through live practical projects and website creation exercises. Unlike theory-based learning, our training focuses heavily on practical website designing workflows used in today’s web industry. Students work on real website layouts, portfolio pages, responsive business websites, and creative design projects that help improve both design thinking and frontend implementation skills. For learners searching for a professional Web Designing Institute in Dharamshala or practical Web Design Training in Himachal Pradesh, this course provides industry-oriented learning with creative exposure and hands-on experience. Netcoder Technology helps students build strong design fundamentals, visual creativity, responsive design understanding, and career-ready skills for opportunities in web designing, UI design, frontend development support, freelancing, and digital creative industries.";
const courseImage = "/site-assets/images/web-designing.webp";
const courseImageAlt = "Web Designing";
const courseTopics = [
  {
    "title": "Introduction to Web Design",
    "detail": "Students are introduced to web design during the first week of class, where they learn the basics of HTML, CSS, and JavaScript as well as an overview of how the web functions. The second week dives into the fundamentals of effective web design, going over important subjects like typography and color theory and assisting students with website planning and wireframing."
  },
  {
    "title": "HTML and CSS",
    "detail": "Weeks three through five concentrate on the fundamentals of HTML and CSS, including HTML syntax, structure, and the creation of different elements such as lists, tables, forms, links, and images. After that, students study CSS selectors, syntax, and styling methods like Grid Layout and Flexbox. Semantic HTML, sophisticated CSS properties, and media queries for responsive web design are examples of advanced topics."
  },
  {
    "title": "JavaScript Basics",
    "detail": "JavaScript basics, such as syntax, variables, data types, functions, and events, are covered in weeks six through eight. After that, they study DOM manipulation, picking and adjusting elements as well as managing events. Advanced topics include an introduction to APIs and AJAX, asynchronous JavaScript with Promises and Async/Await, and features of ES6+."
  },
  {
    "title": "Web Design Tools and Techniques",
    "detail": "In weeks nine and ten, the emphasis is on using design systems and UI kits, as well as design tools like Adobe XD and Figma to create mockups and prototypes. After that, students investigate web design frameworks like Tailwind CSS and Bootstrap to learn how to create and modify responsive layouts for original designs."
  },
  {
    "title": "Project and Portfolio Development",
    "detail": "Students organize, plan, and carry out a web design project in weeks eleven and twelve, with an emphasis on testing and debugging. They then get ready for job interviews and freelance opportunities by putting together an online portfolio to display their work."
  },
  {
    "title": "Advanced Web Design Topics",
    "detail": "Advanced topics like CSS animations, JavaScript interactive element creation, and using animation libraries like GSAP are covered in weeks thirteen and fourteen. Additionally, the fundamentals of SEO, creating accessible websites, and utilizing accessibility testing tools are taught to students."
  }
];
const courseFaqs = [
  {
    "question": "Is Web Designing Only About Making Websites Look Attractive?",
    "answer": "No. Modern web designing also focuses on user experience, responsive layouts, readability, mobile optimization, and easy website navigation along with visual appearance."
  },
  {
    "question": "Will I Create Real Websites During The Training?",
    "answer": "Yes. Students work on responsive business websites, landing pages, portfolio websites, and creative frontend projects for practical experience."
  },
  {
    "question": "Do I Need Coding Knowledge Before Joining This Course?",
    "answer": "No prior coding experience is required. The course starts from fundamentals and gradually moves toward practical responsive website designing concepts."
  },
  {
    "question": "Why Is Responsive Design Important Today?",
    "answer": "Most users browse websites on mobile devices, so responsive design helps websites work properly across mobiles, tablets, and desktops for a better user experience."
  },
  {
    "question": "What Can I Do After Completing A Web Designing Course?",
    "answer": "After completing the training, learners can explore opportunities in Web Designing, Frontend Design Support, UI Design, Freelancing, Website Creation, and Digital Creative Services."
  }
];

export default function CoursePage() {
  return <CourseLanding title={courseHeading} description={courseDescription} image={courseImage} imageAlt={courseImageAlt} topics={courseTopics} faqs={courseFaqs} slug="web-designing" />;
}
