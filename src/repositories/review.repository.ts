import prisma from "@/lib/prisma";

export class ReviewRepository {
  async createReview(data: {
    userId: string;
    collegeId: string;
    rating: number;
    comment: string;
  }) {
    // Create the review
    const review = await prisma.review.create({
      data: {
        userId: data.userId,
        collegeId: data.collegeId,
        rating: data.rating,
        comment: data.comment,
      },
      include: {
        user: {
          select: {
            name: true,
          },
        },
      },
    });

    // Update college average rating
    await this.updateCollegeAverageRating(data.collegeId);

    return review;
  }

  async updateCollegeAverageRating(collegeId: string) {
    const aggregate = await prisma.review.aggregate({
      where: { collegeId },
      _avg: {
        rating: true,
      },
    });

    const averageRating = aggregate._avg.rating || 0;

    // Save average rating back to College table
    await prisma.college.update({
      where: { id: collegeId },
      data: {
        rating: parseFloat(averageRating.toFixed(1)),
      },
    });
  }
}

export const reviewRepository = new ReviewRepository();
