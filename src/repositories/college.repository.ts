import prisma from "@/lib/prisma";
import { Prisma } from "@prisma/client";

export interface CollegeFilters {
  search?: string;
  location?: string;
  category?: string;
  minFee?: number;
  maxFee?: number;
  sortBy?: "rating" | "establishedYear" | "name" | "fees";
  sortOrder?: "asc" | "desc";
  page?: number;
  limit?: number;
}

export class CollegeRepository {
  async findAll(filters: CollegeFilters) {
    const {
      search,
      location,
      category,
      minFee,
      maxFee,
      sortBy = "rating",
      sortOrder = "desc",
      page = 1,
      limit = 10,
    } = filters;

    const skip = (page - 1) * limit;

    // Build prisma where conditions
    const where: Prisma.CollegeWhereInput = {};

    if (search) {
      where.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { description: { contains: search, mode: "insensitive" } },
        { location: { contains: search, mode: "insensitive" } },
      ];
    }

    if (location) {
      where.location = { contains: location, mode: "insensitive" };
    }

    if (category && category !== "All") {
      where.category = { equals: category, mode: "insensitive" };
    }

    // Filter by course fees
    if (minFee !== undefined || maxFee !== undefined) {
      const feeFilter: Prisma.CourseListRelationFilter = {
        some: {
          feesPerYear: {},
        },
      };

      if (minFee !== undefined && feeFilter.some) {
        feeFilter.some.feesPerYear = {
          ...feeFilter.some.feesPerYear,
          gte: minFee,
        };
      }
      if (maxFee !== undefined && feeFilter.some) {
        feeFilter.some.feesPerYear = {
          ...feeFilter.some.feesPerYear,
          lte: maxFee,
        };
      }

      where.courses = feeFilter;
    }

    // Build orderBy conditions
    let orderBy: Prisma.CollegeOrderByWithRelationInput = {};

    if (sortBy === "rating") {
      orderBy = { rating: sortOrder };
    } else if (sortBy === "establishedYear") {
      orderBy = { establishedYear: sortOrder };
    } else if (sortBy === "name") {
      orderBy = { name: sortOrder };
    } else if (sortBy === "fees") {
      // Sort by the minimum fee of courses.
      // In Prisma sorting by relation values can be done by aggregate, but sorting by custom subquery can be complex.
      // Let's sort by rating as fallback or name.
      orderBy = { rating: sortOrder };
    }

    // Get total count matching criteria
    const total = await prisma.college.count({ where });

    // Fetch colleges
    const colleges = await prisma.college.findMany({
      where,
      skip,
      take: limit,
      orderBy,
      include: {
        courses: {
          orderBy: {
            feesPerYear: "asc",
          },
        },
        placements: {
          orderBy: {
            year: "desc",
          },
        },
      },
    });

    return {
      colleges,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async getCollegeBySlug(slug: string) {
    return prisma.college.findUnique({
      where: { slug },
      include: {
        courses: true,
        placements: {
          orderBy: { year: "desc" }
        },
        _count: {
          select: { reviews: true }
        }
      }
    });
  }

  async getCollegesBySlugs(slugs: string[]) {
    return prisma.college.findMany({
      where: {
        slug: { in: slugs }
      },
      include: {
        courses: true,
        placements: {
          orderBy: { year: "desc" }
        },
        _count: {
          select: { reviews: true }
        }
      }
    });
  }

  async findBySlug(slug: string) {
    return prisma.college.findUnique({
      where: { slug },
      include: {
        courses: {
          orderBy: {
            feesPerYear: "asc",
          },
        },
        placements: {
          orderBy: {
            year: "desc",
          },
        },
        reviews: {
          include: {
            user: {
              select: {
                name: true,
              },
            },
          },
          orderBy: {
            createdAt: "desc",
          },
        },
      },
    });
  }

  async findById(id: string) {
    return prisma.college.findUnique({
      where: { id },
      include: {
        courses: true,
        placements: true,
      },
    });
  }
}

export const collegeRepository = new CollegeRepository();
