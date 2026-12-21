import { Hero2 } from "@/components/ui/hero-2";

export default function HeroSection() {
  return (
    <Hero2
      brand="Netcoder"
      showNav={false}
      eyebrow="Netcoder Technology · Dharamshala & Online"
      description="Build career-ready expertise in Full Stack Development, UI/UX Design, Data Science, Cyber Security, and Digital Marketing with hands-on mentorship."
      subDescription="Learn in our Dharamshala classrooms or join live online batches — ship real industry projects, earn verified certifications, and grow with dedicated placement support."
      highlights={[
        { value: "45,000+", label: "Learners trained" },
        { value: "1:1", label: "Mentor guidance" },
        { value: "100%", label: "Practical projects" },
        { value: "Career", label: "Placement support" },
      ]}
      primaryCtaLabel="Explore Courses"
      primaryCtaHref="/courses"
      secondaryCtaLabel="Book a Free Demo"
      secondaryCtaHref="/contact"
      backgroundImage="/site-assets/images/netcoder-hero-bg.webp"
    />
  );
}
