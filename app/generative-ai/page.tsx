import CourseLanding from "@/components/course/CourseLanding";

export const metadata = {
  title: "Generative AI Course | Netcoder Technology",
  description: "Explore generative AI fundamentals, prompt design, responsible use, and practical application building with Netcoder Technology.",
};

const topics = [
  { title: "Generative AI fundamentals", detail: "Understand how generative models create text, images, code, and other content, and where these tools are useful." },
  { title: "Large language models", detail: "Explore tokens, context, model capabilities, and limitations through practical examples." },
  { title: "Prompt design", detail: "Write clear instructions, provide context, and refine prompts for reliable outputs." },
  { title: "Working with AI tools", detail: "Compare common AI workflows for research, writing, coding, and creative tasks." },
  { title: "Building AI applications", detail: "Learn the basics of connecting an application to a model and shaping its responses." },
  { title: "Grounding and evaluation", detail: "Use source material to support responses and check outputs for accuracy and usefulness." },
  { title: "Responsible AI", detail: "Consider privacy, bias, copyright, and human review when using generated content." },
  { title: "Practical project", detail: "Plan and build a small generative AI workflow that solves a real user problem." },
];

const faqs = [
  { question: "Who is this course for?", answer: "This course is for students, developers, creators, and professionals who want to understand and apply generative AI." },
  { question: "Do I need prior AI experience?", answer: "No. The course starts with the fundamentals. Basic computer skills are enough to begin." },
  { question: "Will I work on a project?", answer: "The learning path includes a practical project where you apply the concepts to a useful workflow." },
];

export default function GenerativeAiPage() {
  return (
    <CourseLanding
      title="Generative AI Course"
      description="Learn how generative AI works and put it to use through prompt design, model evaluation, responsible practices, and a practical project. Explore ways to apply AI to content, code, and everyday workflows."
      image="/site-assets/images/machine-learning.webp"
      imageAlt="Generative AI course"
      topics={topics}
      faqs={faqs}
      slug="generative-ai"
    />
  );
}
