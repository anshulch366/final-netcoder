import CourseLanding from "@/components/course/CourseLanding";

export const metadata = { title: "Graphic Design Course in Dharamshala | Netcoder Technology", description: "Join Netcoder Technology’s Graphic Design Course in Dharamshala and learn Photoshop, Illustrator, branding, visual design, typography, and creative design skills through practical training and projects." };

const courseHeading = "Graphic Design Course in Dharamshala | Netcoder Technology";
const courseDescription = "Graphic design has become an essential skill in today’s digital branding, advertising, and creative media industry. Netcoder Technology’s Foundation Graphic Design course in Dharamshala is designed to help students, creative learners, freelancers, and aspiring designers develop practical visual design and branding skills used across modern industries. The training program covers Photoshop, Illustrator, typography, branding, logo design, social media creatives, color theory, layout design, and visual communication concepts through practical assignments and creative projects. Students gain hands-on experience working on real-world design tasks and professional graphic design workflows. With project-based learning, expert mentorship, and practical creative training, this program helps learners build industry-ready skills for careers in graphic design, branding, social media content creation, advertising, and digital media across Dharamshala, Himachal Pradesh, and beyond.";
const courseImage = "/site-assets/images/graphic-design-hero.webp";
const courseImageAlt = "Graphic design workspace with a monitor, colour swatches and drawing tablet";
const courseTopics = [
  {
    "title": "Introduction to Graphic Design",
    "detail": "Introduction to graphic design provides a basic understanding of the principles, tools, and techniques used in visual communication. It covers fundamental concepts such as typography, color theory, layout, and composition, serving as an entry point for individuals interested in exploring the field of graphic design."
  },
  {
    "title": "Digital Tools and Software",
    "detail": "Digital tools and software are applications and programs used for creating, editing, and managing digital content. They encompass a wide range of tools such as graphic design software like Adobe Photoshop and Illustrator, video editing software like Adobe Premiere Pro and Final Cut Pro, and productivity tools like Microsoft Office and Google Workspace"
  },
  {
    "title": "Visual Communication and Branding",
    "detail": "Visual communication is the use of images, graphics, and design elements to convey messages and information effectively. Branding involves creating a unique identity for a product, service, or organization through consistent visual elements such as logos, colors, and typography, to evoke specific emotions and perceptions."
  },
  {
    "title": "Design Projects and Portfolio Development",
    "detail": "Design projects and portfolio development involve creating and showcasing a collection of work that demonstrates a designer's skills, creativity, and expertise. This typically includes a variety of design projects undertaken by the designer, presented in a visually compelling manner to attract potential clients or employers."
  },
  {
    "title": "User Experience (UX) and User Interface (UI) Design",
    "detail": "User Experience (UX) design focuses on creating seamless and enjoyable interactions between users and products or services, ensuring they meet user needs and goals effectively. User Interface (UI) design, on the other hand, deals with the visual and interactive elements of a product or service, aiming to make the interface aesthetically pleasing, intuitive, and easy to use. Together, UX and UI design collaborate to deliver a cohesive and satisfying user experience."
  },
  {
    "title": "Motion Graphics and Animation",
    "detail": "Motion graphics involve the use of graphic design principles to create visually engaging animations that convey information, evoke emotions, or tell stories. Animation, on the other hand, is the process of bringing static images or objects to life through the illusion of motion, typically through sequential drawings or digital manipulation."
  },
  {
    "title": "Digital Marketing and Social Media Design",
    "detail": "Digital marketing involves promoting products, services, or brands using digital channels such as websites, search engines, email, and social media platforms to connect with potential customers and drive engagement and sales. Social media design focuses specifically on creating visually appealing and compelling content for social media platforms to attract, engage, and retain followers, ultimately contributing to the overall digital marketing strategy."
  },
  {
    "title": "Specialization and Portfolio Refinement",
    "detail": "Specialization refers to focusing expertise and skills on a specific area or niche within a broader field. It involves becoming highly proficient and knowledgeable in that particular aspect, allowing for deeper understanding and mastery. Portfolio refinement involves continuously improving and optimizing one's collection of work samples or projects to showcase skills, experience, and achievements effectively."
  },
  {
    "title": "Industry Immersion and Final Project",
    "detail": "Industry immersion involves deeply engaging with the workings, practices, and culture of a specific industry. This typically includes gaining firsthand experience through internships, job shadowing, or networking events to understand the challenges, trends, and dynamics within the industry.A final project is the culmination of academic or professional studies, where individuals showcase their skills, knowledge, and creativity by completing a significant piece of work."
  }
];
const courseFaqs = [
  {
    "question": "Can I Build A Creative Portfolio During This Course?",
    "answer": "Yes, students work on branding projects, posters, social media creatives, logo concepts, and professional design assignments to build a strong graphic design portfolio."
  },
  {
    "question": "Is This Course Helpful For Social Media & Branding Design?",
    "answer": "Absolutely. The program includes practical training in social media creatives, branding visuals, marketing graphics, and digital content design used by modern businesses and creators."
  },
  {
    "question": "Will I Learn Professional Design Software From Scratch?",
    "answer": "Yes, the course starts from design fundamentals and gradually covers professional tools like Adobe Photoshop and Illustrator with practical creative exercises."
  },
  {
    "question": "Can Students From Any Stream Join This Program?",
    "answer": "Yes, students from any educational background can join this course if they are interested in creativity, branding, visual communication, and digital design."
  },
  {
    "question": "What Makes This Graphic Design Training Different In Dharamshala?",
    "answer": "Netcoder Technology focuses on practical learning, real-world creative projects, portfolio development, and industry-focused design skills to help learners become job-ready and freelance-ready."
  },
  {
    "question": "Do I Need Any Prior Design Experience To Join?",
    "answer": "No prior experience is required. The course is designed for beginners and starts with design fundamentals before moving to advanced creative techniques."
  },
  {
    "question": "Which Design Software Will I Learn?",
    "answer": "You will learn industry-standard tools including Adobe Photoshop, Adobe Illustrator, Canva, and other essential graphic design applications used by professionals."
  },
  {
    "question": "Will I Receive A Certificate After Completion?",
    "answer": "Yes, students receive a course completion certificate from Netcoder Technology after successfully completing the training program and projects."
  }
];

export default function CoursePage() {
  return <CourseLanding title={courseHeading} description={courseDescription} image={courseImage} imageAlt={courseImageAlt} topics={courseTopics} faqs={courseFaqs} slug="foundation-graphic" />;
}
