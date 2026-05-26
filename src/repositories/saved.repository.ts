import prisma from "@/lib/prisma";

export class SavedRepository {
  async getSavedColleges(userId: string) {
    const saved = await prisma.savedCollege.findMany({
      where: { userId },
      include: {
        college: {
          include: {
            courses: true,
            placements: true,
          }
        }
      },
      orderBy: { createdAt: "desc" },
    });
    return saved.map(s => s.college);
  }

  async toggleSavedCollege(userId: string, collegeId: string) {
    const existing = await prisma.savedCollege.findUnique({
      where: {
        userId_collegeId: {
          userId,
          collegeId,
        },
      },
    });

    if (existing) {
      await prisma.savedCollege.delete({
        where: { id: existing.id },
      });
      return { saved: false };
    } else {
      await prisma.savedCollege.create({
        data: {
          userId,
          collegeId,
        },
      });
      return { saved: true };
    }
  }

  async checkIsSaved(userId: string, collegeId: string) {
    const existing = await prisma.savedCollege.findUnique({
      where: {
        userId_collegeId: {
          userId,
          collegeId,
        },
      },
    });
    return !!existing;
  }
}

export const savedRepository = new SavedRepository();
