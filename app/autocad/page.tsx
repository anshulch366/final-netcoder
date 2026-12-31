import type { Metadata } from "next";
import CourseLanding from "@/components/course/CourseLanding";

const courseTitle = "AutoCAD Course in Dharamshala, Kangra, H.P | CAD Training at Netcoder Technology";

export const metadata: Metadata = {
  title: courseTitle,
  description:
    "Join Netcoder Technology’s AutoCAD Course in Dharamshala and learn 2D drafting, 3D modeling, CAD design, rendering, and technical drawing with practical training and real-world projects.",
  alternates: { canonical: "/autocad" },
};

const courseTopics = [
  { title: "Getting started with AutoCAD", detail: "Set up a drawing, explore the workspace, and learn how to navigate the tools." },
  { title: "Drawing and editing commands", detail: "Create and refine geometry with line, circle, rectangle, move, copy, rotate, trim, and related commands." },
  { title: "Your first drawing project", detail: "Set units and scale, draw a simple plan, then edit and refine the result." },
  { title: "Precision drafting", detail: "Use coordinates, dimensions, angles, and object snaps to place geometry accurately." },
  { title: "Changing a drawing", detail: "Revise existing objects and adjust their position, scale, shape, and properties." },
  { title: "Working with layers", detail: "Group drawing elements so visibility, organization, and editing stay manageable." },
  { title: "Advanced object types", detail: "Work with polylines, splines, blocks, and hatches in more detailed drawings." },
  { title: "Reading drawing information", detail: "Inspect object properties, measurements, and relationships in a drawing." },
  { title: "Advanced editing", detail: "Use array, mirror, offset, fillet, chamfer, join, and other editing tools." },
  { title: "Inserting blocks", detail: "Reuse grouped objects and place them at the required scale and position." },
  { title: "Setting up a layout", detail: "Prepare a sheet layout and organize drawing views for presentation." },
  { title: "Adding text and annotations", detail: "Label drawings with clear notes and supporting information." },
  { title: "Planning a drawing", detail: "Break a design into clear layers, views, and drafting steps before detailing it." },
  { title: "Applying hatches", detail: "Use hatch patterns to distinguish materials and areas in a plan." },
  { title: "Elevation drawings", detail: "Represent a design from a vertical view with consistent dimensions and details." },
  { title: "Isometric views", detail: "Create a three-dimensional view that communicates the shape of an object." },
  { title: "Printing and plotting", detail: "Check scale, sheet setup, line weights, and output before sharing a drawing." },
  { title: "Introduction to 3D", detail: "Explore the 3D workspace and build on drafting fundamentals with basic models." },
];

const outcomes = [
  "Create and edit accurate 2D technical drawings",
  "Organize drawing details with layers, blocks, and annotations",
  "Prepare plans, elevations, and isometric views",
  "Set up layouts and plot drawings for review",
];

const faqs = [
  {
    question: "What will I learn in the AutoCAD course?",
    answer:
      "You will study 2D drafting, drawing and editing tools, layers, blocks, dimensions, layouts, plotting, and introductory 3D modeling through guided practice.",
  },
  {
    question: "Who can join this AutoCAD training program?",
    answer:
      "The course is suitable for students and learners interested in technical drawing, including people exploring architecture, civil engineering, mechanical design, and interior design.",
  },
  {
    question: "Is practical work included?",
    answer:
      "Yes. The course uses drawing exercises and projects to help you practise the tools and apply them to design tasks.",
  },
  {
    question: "What can I do after learning AutoCAD?",
    answer:
      "AutoCAD skills can support work involving drafting and design in architecture, construction, civil and mechanical engineering, and interior design. Specific roles depend on your wider education and experience.",
  },
  {
    question: "How can I ask about schedule and fees?",
    answer:
      "Use the contact link on this page to ask Netcoder Technology about current batches, schedule, fees, and course details.",
  },
];

export default function AutoCadPage() { return <CourseLanding title={courseTitle} description="Learn to create accurate 2D drawings, organize design details, prepare layouts, and explore 3D modeling with guided practice in Dharamshala." image="/site-assets/images/Design Process-amico.webp" imageAlt="Design process illustration" topics={courseTopics} faqs={faqs} slug="autocad" />; }
