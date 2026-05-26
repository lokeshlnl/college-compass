import { NextRequest, NextResponse } from "next/server";
import { collegeService } from "@/services/college.service";
import { handleError } from "@/lib/error";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    // In Next.js 15, params is a Promise and must be awaited
    const { slug } = await params;

    const college = await collegeService.getCollegeBySlug(slug);

    return NextResponse.json({
      success: true,
      college,
    });
  } catch (error) {
    return handleError(error);
  }
}
