import CourseLanding from "@/components/course/CourseLanding";

export const metadata = { title: "Animation Course in Dharamshala, Kangra H.P. | Netcoder Technology – Animation Training Institute", description: "" };

const courseHeading = "Diploma in 2D & 3D Animation in Dharamshala";
const courseDescription = "Build creative and professional animation skills with Netcoder Technology’s industry-focused Animation Course in Dharamshala. Learn character design, sketching, 2D & 3D animation, motion graphics, rigging, texturing, and rendering using tools like Adobe Animate, Maya, Blender, and After Effects. With practical projects, portfolio development, and expert mentorship, this course helps students prepare for careers in animation, multimedia, gaming, VFX, and digital content creation.";
const courseImage = "/site-assets/images/2d3d-animation.webp";
const courseImageAlt = "2D / 3D Animation";
const courseTopics = [
  {
    "title": "Introduction to Animation",
    "detail": "Learn the history and principles of animation, including the 12 principles of motion. Explore animation techniques such as 2D, 3D, stop-motion, and motion graphics. Get an overview of the animation pipeline followed in leading animation training institutes worldwide."
  },
  {
    "title": "Sketching and Character Design",
    "detail": "Master the fundamentals of sketching, perspective, proportions, and anatomy. Learn character design and animation sketching used in professional studios. This module helps you build a strong base for careers in animation and VFX."
  },
  {
    "title": "2D Animation Fundamentals",
    "detail": "Understand the basics of 2D animation with tools like Adobe Animate and Toon Boom Harmony. Practice lip-syncing, keyframe animation, and storytelling to bring characters to life. Perfect for those looking for animation classes in Dharamshala."
  },
  {
    "title": "Motion Graphics & Compositing",
    "detail": "Create engaging explainer videos, logo animations, and motion graphics using Adobe After Effects. Learn compositing techniques to merge elements seamlessly – a must-have skill for students exploring VFX courses in Himachal Pradesh."
  },
  {
    "title": "3D Modeling & Texturing",
    "detail": "Gain hands-on training in Autodesk Maya and Blender. Learn polygon modeling, UV mapping, and texturing for creating detailed 3D characters and environments. Includes basics of sculpting for those interested in 3D design courses."
  },
  {
    "title": "Rigging & 3D Animation",
    "detail": "Develop skills in rigging, skinning, and facial rigging. Animate walk cycles, body mechanics, and advanced character movements. This section builds strong foundations for a career in 3D animation and character animation courses."
  },
  {
    "title": "Lighting, Rendering & VFX",
    "detail": "Learn 3D lighting, materials, and rendeLearn 3D lighting, materials, and rendering techniques with engines like Arnold and Cycles. Introduction to VFX elements including particles, dynamics, and chroma keying to add cinematic effects. Suitable for students seeking animation & VFX training in Dharamshala.ring techniques with engines like Arnold and Cycles. Introduction to VFX elements including particles, dynamics, and chroma keying to add cinematic effects. Suitable for students seeking animation & VFX training in Dharamshala."
  },
  {
    "title": "Video Editing for Animators",
    "detail": "Students are introduced to professional editing software such as Adobe Premiere Pro. The focus will be on sequencing animated shots, adding transitions and titles, and preparing the final cut for delivery."
  },
  {
    "title": "Sound Design and Audio Syncing",
    "detail": "This module teaches the fundamentals of sound design, including background music, voiceovers, and sound effects. Students will learn how to sync dialogues with lip movement and enhance the storytelling impact of their animations."
  },
  {
    "title": "Final Project & Portfolio Development",
    "detail": "Work on a capstone project such as a short animated film. Build a professional demo reel showcasing 2D and 3D animation, modeling, and compositing. Netcoder Technology also guides you with animation portfolio development and career placement support."
  }
];
const courseFaqs = [
  {
    "question": "What will I learn in this Animation course?",
    "answer": "You will learn 2D & 3D animation, character design, storyboarding, motion graphics, rigging, texturing, rendering, and VFX fundamentals using industry-standard tools like Maya, Blender, Adobe Animate, and After Effects."
  },
  {
    "question": "Who can join this Animation course in Dharamshala?",
    "answer": "This course is suitable for students, beginners, creative learners, and aspiring animators who want to build a career in animation, multimedia, gaming, or digital content creation."
  },
  {
    "question": "Does the course include practical projects?",
    "answer": "YYes, the training includes live assignments, animation projects, and portfolio development to help students gain practical industry experience and creative confidence."
  },
  {
    "question": "What career opportunities are available after this course?",
    "answer": "After completing the course, students can explore careers in animation studios, gaming companies, multimedia agencies, VFX production, advertising, filmmaking, and digital media industries."
  },
  {
    "question": "Does Netcoder provide placement support for Animation students?",
    "answer": "Yes, Netcoder Technology provides career guidance, portfolio support, internship assistance, and placement support to help students prepare for professional opportunities in the animation and multimedia industry."
  }
];

const industryDemand = {
  eyebrow: "Industry demand",
  heading: "Animators Are Among The Most In-Demand Creative Professionals In Entertainment And Media Industries.",
  intro: "Studios, gaming companies, ad agencies, and streaming platforms rely on animators for 2D/3D content, character animation, visual effects, and motion design.",
  stats: [
    { value: "28%", label: "Growth in animation careers over the next few years" },
    { value: "35K+", label: "Animation job opportunities available across India" },
    { value: "₹3L–10L", label: "Average annual salary range for animators" },
    { value: "7 In 10", label: "Brands use animated content for marketing" },
  ],
  outro: "Animation skills are in high demand — from films and gaming to advertising and e-learning, visual storytelling drives modern digital media.",
};

export default function CoursePage() {
  return (
    <CourseLanding
      title={courseHeading}
      heroTitleLines={["Diploma in 2D & 3D", "Animation in", "Dharamshala"]}
      description={courseDescription}
      image={courseImage}
      imageAlt={courseImageAlt}
      topics={courseTopics}
      faqs={courseFaqs}
      faqTitle="Frequently Asked Questions"
      faqDescription="Find answers about our 2D & 3D Animation course, learning approach, software training, practical projects, career opportunities, and how Netcoder Technology helps students build creative industry-ready skills."
      industryDemand={industryDemand}
      slug="animation"
    />
  );
}
