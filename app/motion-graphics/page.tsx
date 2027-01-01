import CourseLanding from "@/components/course/CourseLanding";

export const metadata = { title: "Motion Graphics Course in Dharamshala | Netcoder Technology", description: "" };

const courseHeading = "Motion Graphics Course in Dharamshala | Netcoder Technology";
const heroDescription = "Netcoder Technology’s Motion Graphics Course in Dharamshala, Himachal Pradesh, offers practical training for students, freelancers and creative learners. Covering graphic design, Adobe After Effects, video editing, animation principles, visual effects, typography and branding visuals, the program combines live projects with industry-focused mentorship. Learners build creative confidence and career-ready skills for animation, video editing, graphic design, content creation and digital media.";
const courseDescription = "Motion Graphics and visual content creation are rapidly growing fields in today’s digital media industry. Netcoder Technology’s Motion Graphics Course in Dharamshala is designed for students, freelancers, and creative learners who want practical skills in animation, video editing, visual storytelling, and digital content production. Our program is ideal for learners searching for professional Motion Graphics Training in Himachal Pradesh with practical project experience. The training covers Graphic Design and Motion Graphics, Adobe After Effects, video editing, animation principles, visual effects, typography animation, branding visuals, and social media video content through practical assignments and live creative projects. Students gain hands-on experience with modern creative tools and workflows used in advertising and digital marketing industries. Through practical projects and industry-focused mentorship, learners understand how motion graphics improve branding, storytelling, advertising, and audience engagement. Netcoder Technology’s Motion Graphics Training in Himachal Pradesh helps students build creative confidence and career-ready skills for opportunities in animation, video editing, graphic design, content creation, and digital media production.";
const courseImage = "/site-assets/images/motionGracphics.webp";
const courseImageAlt = "Motion Graphics";
const industryDemand = {
  eyebrow: "Industry demand",
  heading: "Motion Designers Are Among The Most Sought-After Creative Professionals In Digital Media.",
  intro: "Agencies, studios, content creators, and brands rely on motion designers for video intros, explainer videos, social media animations, and visual storytelling.",
  stats: [
    { value: "32%", label: "Growth in motion design careers over the next few years" },
    { value: "30K+", label: "Motion graphics job opportunities available across India" },
    { value: "₹3.5L–10L", label: "Average annual salary range for motion designers" },
    { value: "8 In 10", label: "Brands use motion content for digital marketing" },
  ],
  outro: "Motion graphics skills are essential — from YouTube content to corporate presentations, animated visuals drive audience engagement.",
};
const courseTopics = [
  {
    "title": "Introduction to Graphic Design",
    "detail": "An introduction to graphic design covers the fundamental principles and concepts behind creating visual content for communication purposes. It typically includes understanding design elements such as typography, color theory, layout, and composition, as well as learning about design software and tools used in the industry."
  },
  {
    "title": "Digital Tools and Software",
    "detail": "Digital tools and software encompass the programs and applications used to create, edit, and manipulate digital content. In various fields like graphic design, these tools facilitate tasks ranging from image editing and vector drawing to layout design and animation."
  },
  {
    "title": "Visual Communication and Branding",
    "detail": "Visual communication is the use of images, graphics, and design elements to convey messages and information. Branding involves creating a unique identity for a product, service, or organization through consistent visual elements such as logos, colors, and typography, to evoke specific emotions and perceptions."
  },
  {
    "title": "Motion Graphics Fundamentals",
    "detail": "Motion graphics fundamentals involve the principles and techniques used to create dynamic, animated visuals typically for video, film, or digital media. It encompasses aspects like animation, timing, composition, and storytelling to effectively communicate ideas or messages through moving images."
  },
  {
    "title": "Social Media Content Design",
    "detail": "Social media content design refers to the process of creating visually engaging and compelling material specifically tailored for various social media platforms. It involves understanding the platform's audience, visual trends, and formatting requirements to produce content that attracts attention, encourages engagement, and effectively communicates messages or brand identity."
  },
  {
    "title": "Industry Immersion and Final Project",
    "detail": "Industry immersion and final project involve deeply engaging with a specific field or sector to gain practical experience and insights. This immersion often culminates in a final project that demonstrates mastery of skills and knowledge acquired during the immersion period."
  }
];
const courseFaqs = [
  {
    "question": "What Is The Difference Between Graphic Design & Motion Graphics?",
    "answer": "Graphic Design focuses on static visual communication like posters and branding, while Motion Graphics adds animation and movement to visuals for videos, advertisements, and digital content."
  },
  {
    "question": "Why Are Motion Graphics Important In Digital Marketing & Media?",
    "answer": "Motion graphics help businesses and creators make content more engaging, visually attractive, and interactive for social media, advertising, branding, and audience communication."
  },
  {
    "question": "Will I Create Animated Video Projects During Training?",
    "answer": "Yes, students work on animated videos, typography animations, promotional visuals, transitions, social media creatives, and real-world motion graphics projects."
  },
  {
    "question": "Which Software & Tools Are Covered In This Course?",
    "answer": "The program includes practical training in Adobe After Effects, graphic design tools, video editing software, animation techniques, and creative visual production workflows."
  },
  {
    "question": "What Career Opportunities Are Available After Learning Motion Graphics?",
    "answer": "After completing this program, learners can explore opportunities in Motion Graphics Design, Video Editing, Content Creation, Animation, Advertising, Social Media Marketing, and Digital Media Production."
  }
];

export default function CoursePage() {
  return (
    <CourseLanding
      title={courseHeading}
      heroTitleLines={["Professional Motion", "Graphics Training"]}
      description={courseDescription}
      heroDescription={heroDescription}
      image={courseImage}
      imageAlt={courseImageAlt}
      topics={courseTopics}
      faqs={courseFaqs}
      slug="motion-graphics"
      industryDemand={industryDemand}
      faqTitle="Frequently Asked Questions"
      faqDescription="Find answers about our Motion Graphics training, animation tools, creative video editing, visual effects, practical projects, and career opportunities in digital media and content production."
    />
  );
}
