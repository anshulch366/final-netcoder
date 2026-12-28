import {
  contentRepository,
  type RemoteBlogPost,
  type RemoteLearnerStory,
} from "@/repositories/ContentRepository";

export interface LearnerStoryItem {
  id?: number;
  name: string;
  role: string;
  poster: string;
  video: string;
  quote?: string | null;
}

export class ContentService {
  constructor(private readonly repo = contentRepository) {}

  async getLearnerStories(fallback: LearnerStoryItem[]): Promise<LearnerStoryItem[]> {
    const remote: RemoteLearnerStory[] = await this.repo.fetchLearnerStories();
    if (!remote.length) return fallback;

    return remote.map((item, idx) => ({
      id: item.id,
      name: item.name,
      role: item.role,
      poster: item.poster_url || `/images/academy/${["alumni-ananya.jpg", "alumni-meera.jpg", "alumni-karan.jpg", "mentor-sandeep.jpg"][idx % 4]}`,
      video: item.video_url || "",
      quote: item.quote ?? null,
    }));
  }

  async getBlogs(): Promise<RemoteBlogPost[]> {
    return this.repo.fetchBlogs();
  }

  async getBlogBySlug(slug: string): Promise<RemoteBlogPost | null> {
    return this.repo.fetchBlogBySlug(slug);
  }
}

export const contentService = new ContentService();
