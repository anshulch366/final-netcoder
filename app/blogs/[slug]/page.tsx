import type { Metadata } from "next";
import styles from "../blogs.module.css";
import BlogsClient from "../BlogsClient";
import { pageMetadata } from "@/app/site-metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const readableTitle = slug
    .replace(/-/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
  return pageMetadata(
    `/blogs/${slug}`,
    `${readableTitle} | Netcoder Blog`,
    "Read the latest coding tutorials, career roadmaps, and project guides from Netcoder Technology.",
  );
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return (
    <div className={`${styles.blog} ${styles.editorialShell}`}>
      <BlogsClient initialSlug={slug} />
    </div>
  );
}
