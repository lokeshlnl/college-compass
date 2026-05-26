import { NextResponse } from "next/server";
import { collegeService } from "@/services/college.service";
import { handleError } from "@/lib/error";

// GET /api/colleges/compare?slugs=slug1,slug2
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const slugsParam = searchParams.get("slugs");

    if (!slugsParam) {
      return NextResponse.json({ success: true, data: [] });
    }

    const slugs = slugsParam.split(",").filter(Boolean);
    if (slugs.length === 0) {
      return NextResponse.json({ success: true, data: [] });
    }

    // Limit to max 3
    const limitedSlugs = slugs.slice(0, 3);
    const colleges = await collegeService.getCollegesBySlugs(limitedSlugs);
    
    return NextResponse.json({ success: true, data: colleges });
  } catch (error) {
    return handleError(error);
  }
}
