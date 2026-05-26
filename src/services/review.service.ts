import { reviewRepository } from "@/repositories/review.repository";
import { collegeRepository } from "@/repositories/college.repository";
import { ReviewInput } from "@/lib/validators";
import { AppError } from "@/lib/error";

export class ReviewService {
  async addReview(userId: string, input: ReviewInput) {
    // Check if college exists
    const college = await collegeRepository.findById(input.collegeId);
    if (!college) {
      throw new AppError("College not found", 404);
    }

    return reviewRepository.createReview({
      userId,
      collegeId: input.collegeId,
      rating: input.rating,
      comment: input.comment,
    });
  }
}

export const reviewService = new ReviewService();
