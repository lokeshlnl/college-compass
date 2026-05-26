import { NextRequest, NextResponse } from "next/server";
import { collegeService } from "@/services/college.service";
import { CollegeFilters } from "@/repositories/college.repository";
import { handleError } from "@/lib/error";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);

    const search = searchParams.get("search") || undefined;
    const location = searchParams.get("location") || undefined;
    const category = searchParams.get("category") || undefined;
    
    const minFeeParam = searchParams.get("minFee");
    const maxFeeParam = searchParams.get("maxFee");
    const minFee = minFeeParam ? parseFloat(minFeeParam) : undefined;
    const maxFee = maxFeeParam ? parseFloat(maxFeeParam) : undefined;

    const sortBy = (searchParams.get("sortBy") as "rating" | "establishedYear" | "name" | "fees" | null) || "rating";
    const sortOrder = (searchParams.get("sortOrder") as "asc" | "desc" | null) || "desc";

    const pageParam = searchParams.get("page");
    const limitParam = searchParams.get("limit");
    const page = pageParam ? parseInt(pageParam, 10) : 1;
    const limit = limitParam ? parseInt(limitParam, 10) : 10;

    const filters: CollegeFilters = {
      search,
      location,
      category,
      minFee,
      maxFee,
      sortBy,
      sortOrder,
      page,
      limit,
    };

    const data = await collegeService.getColleges(filters);

    return NextResponse.json({
      success: true,
      data,
    });
  } catch (error) {
    return handleError(error);
  }
}
