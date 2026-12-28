export interface RemoteLearnerStory {
  id: number;
  name: string;
  role: string;
  poster_url: string | null;
  video_url: string | null;
  quote?: string | null;
  sort_order?: number;
}

export interface RemoteBlogPost {
  id: number;
  title: string;
  slug: string;
  category: string;
  read_time: string;
  excerpt: string | null;
  content: string;
  cover_image_url: string | null;
  author_name: string;
  faqs?: Array<{ question: string; answer: string }> | null;
  published_at: string | null;
}

const API_BASE = (
  process.env.NEXT_PUBLIC_API_URL ||
  "https://phplaravel-1264585-6836193.cloudwaysapps.com/api/v1"
).replace(/\/+$/, "");

export class ContentRepository {
  async fetchLearnerStories(): Promise<RemoteLearnerStory[]> {
    try {
      const res = await fetch(`${API_BASE}/public/learner-stories`, {
        cache: "no-store",
      });
      if (!res.ok) return [];
      const json = (await res.json()) as { data?: RemoteLearnerStory[] };
      return Array.isArray(json.data) ? json.data : [];
    } catch {
      return [];
    }
  }

  async fetchBlogs(): Promise<RemoteBlogPost[]> {
    try {
      const res = await fetch(`${API_BASE}/public/blogs`, {
        cache: "no-store",
      });
      if (!res.ok) return [];
      const json = (await res.json()) as { data?: RemoteBlogPost[] };
      return Array.isArray(json.data) ? json.data : [];
    } catch {
      return [];
    }
  }

  async fetchBlogBySlug(slug: string): Promise<RemoteBlogPost | null> {
    try {
      const res = await fetch(
        `${API_BASE}/public/blogs/${encodeURIComponent(slug)}`,
        { cache: "no-store" },
      );
      if (!res.ok) return null;
      const json = (await res.json()) as { data?: RemoteBlogPost };
      return json.data ?? null;
    } catch {
      return null;
    }
  }
}

export const contentRepository = new ContentRepository();
