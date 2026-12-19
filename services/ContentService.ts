import {
  contentRepository,
  type RemoteBlogPost,
  type RemoteLearnerStory,
} from "@/repositories/ContentRepository";

export interface LearnerStoryItem {
  name: string;
  role: string;
  poster: string;
  video: string;
}

export class ContentService {
  constructor(private readonly repo = contentRepository) {}

  async getLearnerStories(fallback: LearnerStoryItem[]): Promise<LearnerStoryItem[]> {
    const remote: RemoteLearnerStory[] = await this.repo.fetchLearnerStories();
    if (!remote.length) return fallback;

    return remote.map((item, idx) => ({
      name: item.name,
      role: item.role,
      poster: item.poster_url || `/images/learners/learner-${(idx % 5) + 1}.jpg`,
      video: item.video_url || `/videos/learners/learner-${(idx % 5) + 1}.mp4`,
    }));
  }

  async getBlogs(): Promise<RemoteBlogPost[]> {
    return this.repo.fetchBlogs();
  }
}

export const contentService = new ContentService();
