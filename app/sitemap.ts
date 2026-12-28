import type { MetadataRoute } from "next";
import { courses } from "@/data/courses";
import { lessons } from "@/data/lessons";
import { learningLanguages } from "@/data/learning-resources";
import { resourceHref } from "@/data/resource-navigation";
import { siteOrigin } from "./site-metadata";

const staticMarketingPaths = [
  "/",
  "/on-campus-courses",
  "/courses",
  "/learning",
  "/services",
  "/who-we-are",
  "/about",
  "/blogs",
  "/resources",
  "/contact",
  "/aeo-geo",
  "/scholarship-test",
  // Online Mentorship Programs
  "/web-app-online",
  "/data-science-online",
  "/data-analytics-online",
  "/digital-marketing-online",
  "/ethical-hacking-online",
  // Key On-Campus Courses (Dharamshala & Kangra, Himachal Pradesh)
  "/fullstack-web-development",
  "/mern-stack",
  "/mean-stack",
  "/web-development",
  "/web-designing",
  "/foundation-graphic",
  "/graphic-and-web-designing",
  "/ui-ux",
  "/animation",
  "/motion-graphics",
  "/digital-content-creator",
  "/data-science-machine-learning",
  "/data-analytics",
  "/business-analytics",
  "/cyber-security",
  "/ethical-hacking",
  "/digital-marketing",
  "/social-media-marketing",
  "/seo-course",
  "/software-engineering",
  "/data-structures",
  "/system-design",
  "/devops-course",
  "/php-training",
  "/wordpress",
  "/autocad",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = Array.from(
    new Set([
      ...staticMarketingPaths,
      ...courses.flatMap((course) => [`/courses/${course.slug}`, `/resources/${course.slug}`]),
      ...lessons.map((lesson) => `/courses/${lesson.course}/lessons/${lesson.slug}`),
      ...learningLanguages.flatMap((subject) =>
        subject.lessons.map((lesson) => resourceHref(subject.id, lesson.id)),
      ),
    ]),
  );

  return paths.map((path) => ({
    url: new URL(path, siteOrigin).href.replaceAll("&", "&amp;"),
  }));
}
