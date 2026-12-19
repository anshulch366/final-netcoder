"use client";

import { Testimonials4, type TestimonialItem } from "@/components/ui/testimonials-4";
import { ALUMNI_STORIES, REVIEWS } from "../home-data";

const placedTestimonials: TestimonialItem[] = [
  ...ALUMNI_STORIES.map((story) => ({
    name: story.name,
    role: `${story.role} at ${story.company}`,
    avatar: story.image,
    content: story.quote,
  })),
  ...REVIEWS.map((review) => ({
    name: review.name,
    role: `${review.role} · ${review.track}`,
    avatar: review.image,
    content: review.quote,
  })),
];

export default function PlacedStudentsSection() {
  return (
    <Testimonials4
      eyebrow="Placed Students"
      title={
        <>
          Trusted by learners building{" "}
          <span style={{ color: "var(--brand-orange, #ff5532)" }}>real careers</span>
        </>
      }
      description="Hear from Netcoder alumni who trained in our Dharamshala classrooms and live online cohorts before landing roles at top product teams and digital agencies."
      stats={[
        { value: "45,000+", label: "Learners trained" },
        { value: "5.0 ★", label: "Student rating" },
        { value: "1:1", label: "Placement mentorship" },
      ]}
      testimonials={placedTestimonials}
    />
  );
}
