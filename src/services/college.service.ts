import { collegeRepository, CollegeFilters } from "@/repositories/college.repository";
import { AppError } from "@/lib/error";

export class CollegeService {
  async getColleges(filters: CollegeFilters) {
    return collegeRepository.findAll(filters);
  }

  async getCollegeBySlug(slug: string) {
    const college = await collegeRepository.findBySlug(slug);
    if (!college) {
      throw new AppError(`College with slug "${slug}" not found`, 404);
    }
    return college;
  }

  async getCollegesBySlugs(slugs: string[]) {
    if (!slugs || slugs.length === 0) return [];
    return await collegeRepository.getCollegesBySlugs(slugs);
  }

  async getCollegeById(id: string) {
    const college = await collegeRepository.findById(id);
    if (!college) {
      throw new AppError(`College with ID "${id}" not found`, 404);
    }
    return college;
  }
}

export const collegeService = new CollegeService();
