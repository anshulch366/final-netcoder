import CourseLanding from "@/components/course/CourseLanding";

export const metadata = {
  title: "AEO & GEO Course in Dharamshala | Netcoder Technology",
  description: "Learn Answer Engine Optimization and Generative Engine Optimization through content strategy, structured data, and AI search visibility practice.",
};

const topics = [
  { title: "AEO & GEO Fundamentals", detail: "Understand how answer engines and generative search experiences present information, and how these approaches relate to SEO." },
  { title: "Audience Questions & Search Intent", detail: "Research the questions people ask and organize content around clear, useful answers." },
  { title: "Answer-Ready Content", detail: "Write concise explanations, helpful headings, FAQs, and supporting detail that readers can verify." },
  { title: "Structured Data & Technical Foundations", detail: "Explore schema markup, crawlability, internal links, and page structure that help systems understand content." },
  { title: "Credibility & Source Quality", detail: "Support claims with reliable sources, clear authorship, and regularly reviewed information." },
  { title: "AI Search Visibility Measurement", detail: "Track relevant queries, referrals, and content performance, then refine pages based on evidence." },
];

const faqs = [
  { question: "What do AEO and GEO mean?", answer: "AEO means Answer Engine Optimization and GEO means Generative Engine Optimization. Both focus on making useful content easier to discover and understand in answer and AI search experiences." },
  { question: "Do I need to learn SEO first?", answer: "Basic SEO knowledge is helpful, but the course starts with the foundations before covering answer-focused content and AI search visibility." },
  { question: "Will this course include practical work?", answer: "The curriculum includes question research, content planning, structured data concepts, and measuring search visibility." },
];

export default function CoursePage() {
  return <CourseLanding
    title="AEO & GEO Course in Dharamshala | Netcoder Technology"
    description="Learn to plan clear, trustworthy content for answer engines and generative search experiences. Explore audience questions, structured data, technical foundations, and practical ways to measure visibility."
    image="/site-assets/images/digital-marketing.webp"
    imageAlt="Digital marketing course illustration"
    topics={topics}
    faqs={faqs}
    slug="aeo-geo"
  />;
}
