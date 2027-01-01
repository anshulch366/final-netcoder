import CourseLanding from "@/components/course/CourseLanding";

export const metadata = {
  title: "Foundation Graphic Design Training Program | Netcoder Technology",
  description: "Learn Photoshop, Illustrator, typography, colour theory, branding, logo, layout, and social media design through practical projects and expert mentorship in Dharamshala.",
};

const courseHeading = "Foundation Graphic Design Training Program";
const courseDescription = "Netcoder Technology's Foundation Graphic Design course in Dharamshala teaches Photoshop, Illustrator, typography, colour theory, branding, logo, layout and social media design. Through practical projects and expert mentorship, students, freelancers and aspiring designers build industry-ready skills for careers in graphic design, advertising and digital media.";
const courseImage = "/site-assets/images/GracphicWebDesigning.webp";
const courseImageAlt = "Graphics & Web Designing";
const courseTopics = [
  {
    "title": "Introduction to Design Principles",
    "detail": "Discover the fundamentals of design by investigating components such as line, shape, color, texture, and space. Recognize fundamental concepts like unity, rhythm, balance, contrast, and emphasis. Utilize these design principles in a variety of settings to produce visually stunning and useful designs."
  },
  {
    "title": "Basics of Digital Tools and Software",
    "detail": "Start by learning how to edit basic images in Adobe Photoshop and creating vector graphics in Adobe Illustrator. Discover the foundations of UI/UX design with programs like Sketch or Figma, and master layout design with Adobe InDesign. These abilities serve as the cornerstone of expert digital design."
  },
  {
    "title": "Introduction to Web Design",
    "detail": "Discover the fundamentals of web design by beginning with an overview of HTML for elements and structure and a basic understanding of CSS for layout and styling. To create websites that look amazing on all devices, understand the fundamentals of responsive design."
  },
  {
    "title": "Introduction to Branding and Visual Communication",
    "detail": "Discover the foundations of visual communication and logo design, as well as branding and identity design. Recognize the significance of typography in developing identity systems and brand assets that flow together. Discover how to create fundamental brand components that clearly convey a company's mission and core values."
  },
  {
    "title": "Advanced Graphic Design Principles",
    "detail": "Dive into complex color theory and its applications, as well as advanced design principles and elements. To improve your designs, experiment with expressive typography and other advanced typographic techniques. Develop the ability to modify your designs for a range of platforms and media to ensure their adaptability and efficacy in diverse settings."
  },
  {
    "title": "Advanced Web Design",
    "detail": "Develop your web design abilities by learning sophisticated HTML/CSS techniques. Pay particular attention to media queries a Focus on responsive design with media queries and flexible layouts to improve your web design abilities. Learn advanced HTML/CSS techniques. Develop strong, dynamic websites by learning the fundamentals of content management systems (CMS) and back-end development, as well as front-end frameworks like Foundation and Bootstrap."
  },
  {
    "title": "Advanced UI/UX Design",
    "detail": "Gain expertise in user experience (UX) design by delving deeply into complex subjects. Develop your ability to perform user research and usability testing efficiently to help with design decisions. To develop digital products that are focused on the needs of users, apply design thinking techniques and iterative design processes. Make sure your designs satisfy the varied needs and preferences of your users by putting a strong emphasis on accessibility and inclusivity."
  },
  {
    "title": "Integration and Specialization",
    "detail": "To produce unified and successful design solutions, combine the principles of web and graphic design. Select a specialty that reflects your interests, such as social media design or motion graphics, and create extensive projects that highlight your abilities. Develop and broaden your design portfolio via practical experience and group projects to get ready for a lucrative career in the creative sector."
  },
  {
    "title": "Industry Immersion and Final Project",
    "detail": "Attend professional workshops and guest lectures to get a deep understanding of the industry. Work together with industry partners on practical projects that will culminate in a presentation of the capstone project. To bolster your knowledge and prepare for the design industry, consider career options in graphic, web, and user experience design."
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
  },
  {
    "question": "Are Real Client Projects Included In The Training?",
    "answer": "Yes, students get opportunities to work on practical projects inspired by real business requirements, helping them gain industry-relevant experience."
  },
  {
    "question": "Can I Start Freelancing After Completing This Course?",
    "answer": "Yes, the course helps you develop portfolio projects, branding skills, and professional workflows that can help you start freelance graphic design work."
  },
  {
    "question": "Does The Course Cover Logo Design And Brand Identity?",
    "answer": "Yes, students learn logo design, color theory, typography, brand guidelines, visual identity creation, and professional branding techniques."
  },
  {
    "question": "Will I Learn Social Media Post And Advertisement Design?",
    "answer": "Yes, the curriculum includes Instagram posts, Facebook ads, YouTube thumbnails, banner designs, marketing creatives, and promotional graphics."
  },
  {
    "question": "Are Placement Assistance And Interview Preparation Provided?",
    "answer": "Yes, Netcoder Technology provides career guidance, portfolio reviews, interview preparation, resume support, and placement assistance for eligible students."
  },
  {
    "question": "How Long Does It Take To Complete The Graphic Design Course?",
    "answer": "The duration depends on the selected training program, but most students complete the course within a few months while building a professional portfolio."
  },
  {
    "question": "Why Choose Netcoder Technology For Graphic Design Training In Dharamshala?",
    "answer": "Netcoder Technology offers practical training, expert mentorship, live projects, portfolio development, industry-relevant tools, certification, and career-focused learning in Dharamshala."
  }
];

export default function CoursePage() {
  return <CourseLanding title={courseHeading} description={courseDescription} image={courseImage} imageAlt={courseImageAlt} topics={courseTopics} faqs={courseFaqs} slug="graphic-and-web-designing" faqTitle="Frequently Asked Questions" faqDescription="Find answers about our Graphic Design training, Photoshop and Illustrator tools, practical creative projects, branding skills, certification, and career opportunities in visual design and digital media." />;
}
