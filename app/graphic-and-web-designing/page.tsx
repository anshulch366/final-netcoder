import CourseLanding from "@/components/course/CourseLanding";

export const metadata = { title: "Graphic & Web Designing Course in Dharamshala, Kangra, Himachal Pradesh", description: "" };

const courseHeading = "Graphic & Web Designing Course in Dharamshala, Kangra, Himachal Pradesh";
const courseDescription = "Graphic and Web Designing are among the most in-demand creative skills in today’s digital media and online business industry. Netcoder Technology’s Graphic & Web Designing course in Dharamshala is designed to help students, freelancers, and creative learners build practical visual design and responsive website designing skills used in modern digital platforms. The training program covers Photoshop, Illustrator, branding, typography, HTML, CSS, responsive web design, UI concepts, website layouts, and digital creative tools through practical assignments and real-world projects. Students gain hands-on experience designing creative graphics, modern web pages, and digital branding assets using industry-standard tools and technologies. With project-based learning, portfolio development, and expert mentorship, this program helps learners build industry-ready skills for careers in graphic designing, web designing, UI design, branding, digital media, and freelance creative services across Dharamshala, Himachal Pradesh, and beyond.";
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
    "question": "Why Should I Learn Graphic & Web Designing Together?",
    "answer": "Learning both graphic and web designing helps students develop creative branding skills along with website designing knowledge, making them capable of creating complete digital experiences for modern businesses and brands."
  },
  {
    "question": "What Is The Main Purpose Of Graphic & Web Designing?",
    "answer": "The main purpose is to create visually appealing designs and user-friendly websites that improve branding, communication, online presence, and customer engagement in the digital world."
  },
  {
    "question": "Will I Learn How Creative Design Works In Real Websites?",
    "answer": "Yes, students understand how graphics, colors, layouts, typography, and UI elements are used together in responsive and modern website design projects."
  },
  {
    "question": "How Can This Course Help In Freelancing Or Business Growth?",
    "answer": "This training helps learners create branding materials, social media creatives, and professional websites, which are highly useful for freelancing, startups, local businesses, and digital marketing services."
  },
  {
    "question": "Is Graphic & Web Designing A Good Career Option Today?",
    "answer": "Absolutely. Businesses, startups, creators, and digital brands continuously need skilled designers for branding, social media, UI design, and responsive website development, making it a strong creative career option."
  }
];

export default function CoursePage() {
  return <CourseLanding title={courseHeading} description={courseDescription} image={courseImage} imageAlt={courseImageAlt} topics={courseTopics} faqs={courseFaqs} slug="graphic-and-web-designing" />;
}
