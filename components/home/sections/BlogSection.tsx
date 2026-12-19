"use client";

import Blog2, { type BlogCardItem } from "@/components/ui/blog-2";

const posts: BlogCardItem[] = [
  {
    id: 101,
    meta: "Web Dev · 6 min read",
    title: "Full Stack + AI Web Development: Fees, Salary & Roadmap",
    author: { name: "Netcoder Editorial", role: "Engineering Team" },
    href: "/blogs",
    variant: "orange",
  },
  {
    id: 102,
    meta: "Data & SQL · 5 min read",
    title: "Data Analytics & SQL Career Guide: Projects & Salaries",
    author: { name: "Data Mentors", role: "Analytics Track" },
    href: "/blogs",
    variant: "white",
  },
  {
    id: 103,
    meta: "UI/UX · 6 min read",
    title: "UI/UX Design Courses, Scope & Portfolio Roadmap 2026",
    author: { name: "Design Studio", role: "Product Design" },
    href: "/blogs",
    variant: "orange",
  },
  {
    id: 104,
    meta: "Cyber Security · 5 min read",
    title: "Cyber Security & Ethical Hacking: Skills & Job Paths",
    author: { name: "Security Lab", role: "Defense Team" },
    href: "/blogs",
    variant: "white",
  },
  {
    id: 105,
    meta: "Marketing · 5 min read",
    title: "Digital Marketing, Performance Ads & SEO Strategy",
    author: { name: "Growth Team", role: "Performance Marketing" },
    href: "/blogs",
    variant: "orange",
  },
  {
    id: 106,
    meta: "Career · 5 min read",
    title: "Inside Netcoder Dharamshala: Live Projects & Placements",
    author: { name: "Netcoder Campus", role: "Dharamshala" },
    href: "/blogs",
    variant: "white",
  },
];

export default function BlogSection() {
  return (
    <Blog2
      header={{
        heading: "Latest Insights & Career Guides",
        description:
          "Practical roadmaps, salary benchmarks, live project notes, and placement tips written by Netcoder mentors.",
        ctaText: "View all articles",
        ctaHref: "/blogs",
      }}
      posts={posts}
    />
  );
}
