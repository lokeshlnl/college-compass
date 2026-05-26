import { savedRepository } from "@/repositories/saved.repository";
import { AppError } from "@/lib/error";

export class SavedService {
  async getSavedColleges(userId: string) {
    if (!userId) throw new AppError("User ID is required", 400);
    return await savedRepository.getSavedColleges(userId);
  }

  async toggleSavedCollege(userId: string, collegeId: string) {
    if (!userId || !collegeId) throw new AppError("User ID and College ID are required", 400);
    return await savedRepository.toggleSavedCollege(userId, collegeId);
  }

  async checkIsSaved(userId: string, collegeId: string) {
    if (!userId || !collegeId) return false;
    return await savedRepository.checkIsSaved(userId, collegeId);
  }
}

export const savedService = new SavedService();
