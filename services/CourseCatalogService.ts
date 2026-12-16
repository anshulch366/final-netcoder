import type { LmsCourse } from "@/data/lms-courses";
import type { ICourseRepository } from "@/repositories/contracts/ICourseRepository";
import { courseRepository } from "@/repositories/CourseRepository";

export class CourseCatalogService {
  constructor(private readonly repo: ICourseRepository = courseRepository) {}

  listCourses(options?: { category?: string; query?: string }): readonly LmsCourse[] {
    const base = options?.category
      ? this.repo.findByCategory(options.category)
      : this.repo.findAll();

    const q = options?.query?.trim().toLowerCase();
    if (!q) return base;

    return base.filter(
      (course) =>
        course.title.toLowerCase().includes(q) ||
        course.category.toLowerCase().includes(q) ||
        course.subtitle.toLowerCase().includes(q) ||
        course.description.toLowerCase().includes(q),
    );
  }

  getCourseById(id: string): LmsCourse | undefined {
    return this.repo.findById(id);
  }

  listCategories(): string[] {
    const unique = new Set<string>();
    for (const course of this.repo.findAll()) {
      unique.add(course.category);
    }
    return Array.from(unique);
  }
}

export const courseCatalogService = new CourseCatalogService();
