import CourseLanding from "@/components/course/CourseLanding";

export const metadata = { title: "Web Designing Course in Dharamshala | Web Design Training", description: "" };

const courseHeading = "Creative Web Designing Training Program";
const courseDescription = "Netcoder Technology's Web Designing Course in Dharamshala helps students, freelancers and beginners create attractive, responsive websites. Learn HTML, CSS, Bootstrap, UI concepts, landing page and mobile-friendly design through live projects. Practical training and creative exposure build strong design fundamentals, portfolios and career-ready skills for opportunities in web designing, UI design, frontend support, freelancing and digital creative industries.";
const courseImage = "/images/courses/web-designing-hero.webp";
const courseImageAlt = "Creative web designing team building responsive website layouts";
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

const industryDemand = {
  eyebrow: "Industry demand",
  heading: "Web Designers Are Among The Most In-Demand Creative Professionals In Today's Digital World.",
  intro: "Businesses, startups, agencies, and e-commerce brands rely on web designers for responsive websites, landing pages, UI layouts, and digital presence.",
  stats: [
    { value: "30%", label: "Growth in web design careers over the next few years" },
    { value: "60K+", label: "Web design job opportunities available across India" },
    { value: "₹3L–9L", label: "Average annual salary range for web designers" },
    { value: "8 In 10", label: "Businesses need professional website design" },
  ],
  outro: "Web design skills are essential — every modern business needs a responsive, visually attractive website to connect with customers online.",
};

export default function CoursePage() {
  return (
    <CourseLanding
      title={courseHeading}
      description={courseDescription}
      heroDescription={courseDescription}
      image={courseImage}
      imageAlt={courseImageAlt}
      topics={courseTopics}
      faqs={courseFaqs}
      faqTitle="Frequently Asked Questions"
      faqDescription="Explore answers about responsive web design, HTML & CSS training, practical website creation, UI layouts, creative frontend design, and career opportunities after web designing training."
      industryDemand={industryDemand}
      slug="web-designing"
    />
  );
}
