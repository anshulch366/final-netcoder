import { lmsCourses, type LmsCourse } from "@/data/lms-courses";
import type { ICourseRepository } from "./contracts/ICourseRepository";

export class CourseRepository implements ICourseRepository {
  private readonly courses: readonly LmsCourse[];

  constructor(courses: readonly LmsCourse[] = lmsCourses) {
    this.courses = courses;
  }

  findAll(): readonly LmsCourse[] {
    return this.courses;
  }

  findById(id: string): LmsCourse | undefined {
    const normalized = id.trim().toLowerCase();
    return this.courses.find((course) => course.id.toLowerCase() === normalized);
  }

  findByCategory(category: string): readonly LmsCourse[] {
    const normalized = category.trim().toLowerCase();
    if (!normalized || normalized === "all") {
      return this.courses;
    }
    return this.courses.filter((course) => course.category.toLowerCase() === normalized);
  }
}

export const courseRepository = new CourseRepository();
