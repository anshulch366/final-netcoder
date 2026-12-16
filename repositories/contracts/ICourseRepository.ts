import type { LmsCourse } from "@/data/lms-courses";

export interface ICourseRepository {
  findAll(): readonly LmsCourse[];
  findById(id: string): LmsCourse | undefined;
  findByCategory(category: string): readonly LmsCourse[];
}
