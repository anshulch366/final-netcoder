import CourseLanding from "@/components/course/CourseLanding";

export const metadata = { title: "UI/UX Design Course in Dharamshala | UI UX Training", description: "" };

const courseHeading = "Professional UI/UX Design Training";
const courseDescription = "Netcoder Technology's UI/UX Design Course in Dharamshala, Himachal Pradesh, helps students and aspiring designers build practical skills. Learn UI and UX design, Figma, wireframing, prototyping, and responsive, mobile app and website design through live projects. With industry-focused mentorship, learners understand how to improve usability and customer experience, gaining creative confidence and career-ready skills for opportunities in UI/UX, web, app and digital product development.";
const courseImage = "/site-assets/images/ui-designing.webp";
const courseImageAlt = "UX & UI Design";
const courseTopics = [
  {
    "title": "Introduction To UX",
    "detail": "UX (User Experience) is the holistic quality of interaction that users have with a product or service, encompassing their perceptions, emotions, and behaviors throughout the entire experience."
  },
  {
    "title": "UX Law",
    "detail": "UX laws are principles and guidelines derived from user experience research and psychology that inform the design of products and services to enhance usability, satisfaction, and overall user experience."
  },
  {
    "title": "UX Research",
    "detail": "UX research is the systematic study of users' behaviors, needs, and preferences to inform the design and improvement of products or services, aiming to enhance usability and user satisfaction."
  },
  {
    "title": "Introduction To UI",
    "detail": "UI typically refers to an initial overview or basic understanding of User Interface design principles and concepts, emphasizing elements such as layout, visual design, and user interaction."
  },
  {
    "title": "Building Blocks Of Visual Design",
    "detail": "The bUIlding blocks of visual design are the fundamental elements used to create visual compositions. These typically include elements like color, typography, shape, line, texture, and space. Each of these components contributes to the overall aesthetic and communication of a design."
  },
  {
    "title": "Typography",
    "detail": "Typography refers to the art and technique of arranging type to make written language legible, readable, and visually appealing. It involves selecting typefaces, adjusting font sizes, spacing, and alignment to effectively communicate the intended message in a design or piece of text."
  },
  {
    "title": "Color Theory",
    "detail": "Color theory is the study of how colors interact with each other and how they are perceived by viewers. It explores principles such as color harmony, contrast, and the psychological effects of different colors."
  },
  {
    "title": "Logo Design",
    "detail": "Logo design is the process of creating a unique visual symbol or mark that represents a brand, company, or organization. It involves combining typography, imagery, color, and other design elements to communicate the essence and values of the entity it represents."
  },
  {
    "title": "Iconography",
    "detail": "Iconography is the study or use of symbols and icons to convey meaning, often in the context of visual communication, art, or design."
  },
  {
    "title": "Moodboard",
    "detail": "A moodboard is a visual collage or collection of images, text, and other elements that represent the desired mood, style, or aesthetic for a project."
  },
  {
    "title": "Designing For Mobile",
    "detail": "Designing for mobile involves creating digital interfaces and experiences specifically tailored to smartphones and tablets. It reqUIres consideration of factors such as small screen sizes, touch-based interaction, and varied device capabilities. Mobile design focuses on optimizing user interfaces for efficient navigation, readability, and usability on mobile devices."
  },
  {
    "title": "Grid System",
    "detail": "A grid system in UI/UX design is a structured layout framework consisting of vertical and horizontal lines used to organize content and elements on a screen. It helps designers achieve consistency, balance, and alignment in their designs, making it easier for users to navigate and understand the interface."
  },
  {
    "title": "Starting With Design",
    "detail": "\"Starting with design\" in UI/UX involves the initial stages of creating digital products or experiences, where designers begin by defining goals, understanding user needs, and conceptualizing design concepts."
  },
  {
    "title": "Android & iOS guidelines",
    "detail": "Android and iOS gUIdelines are sets of design principles, standards, and best practices provided by Google and Apple respectively for developers and designers creating apps for their respective platforms."
  },
  {
    "title": "Latest Design Trends",
    "detail": "The latest design trends in UI/UX encompass emerging approaches, styles, and techniques that shape the visual and experiential aspects of digital products. These trends often include elements such as minimalism, neumorphism, dark mode, immersive experiences, micro-interactions, and personalized user interfaces, among others."
  }
];
const courseFaqs = [
  {
    "question": "What Is The Difference Between UI & UX Design?",
    "answer": "UI Design focuses on the visual appearance of digital products, while UX Design focuses on improving user experience, usability, and interaction flow."
  },
  {
    "question": "Why Is UI/UX Design Important For Websites & Apps?",
    "answer": "UI/UX Design helps businesses create visually attractive, user-friendly, and engaging digital experiences that improve customer satisfaction and interaction."
  },
  {
    "question": "Will I Learn Figma & Practical Design Tools During Training?",
    "answer": "Yes, students learn practical UI/UX tools including Figma, wireframing, prototyping, responsive layouts, and modern interface design techniques."
  },
  {
    "question": "Is This Course Helpful For Freelancing & Creative Careers?",
    "answer": "Absolutely. UI/UX skills are highly valuable for freelancers, designers, startups, agencies, and companies building websites, apps, and digital products."
  },
  {
    "question": "What Career Opportunities Are Available After Learning UI/UX Design?",
    "answer": "After completing this program, learners can explore opportunities in UI Design, UX Design, Product Design, Web Design, Mobile App Design, Freelancing, and Digital Product Development."
  }
];

const industryDemand = {
  eyebrow: "Industry demand",
  heading: "UI/UX Designers Are Among The Most Sought-After Professionals In Product Design And Tech Industries.",
  intro: "Tech companies, startups, agencies, and enterprises rely on UI/UX designers for product design, user research, prototyping, and creating seamless digital experiences.",
  stats: [
    { value: "40%", label: "Growth in UI/UX design careers expected in coming years" },
    { value: "45K+", label: "UI/UX design job opportunities available across India" },
    { value: "₹4L–12L", label: "Average annual salary range for UI/UX designers" },
    { value: "9 In 10", label: "Tech companies prioritize user experience design" },
  ],
  outro: "UI/UX design skills are critical — creating intuitive, user-centered digital experiences is essential for every successful product.",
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
      faqDescription="Find answers about our UI/UX Design training, Figma tools, wireframing, responsive design, practical projects, and career opportunities in web and app design."
      industryDemand={industryDemand}
      slug="ui-ux"
    />
  );
}
