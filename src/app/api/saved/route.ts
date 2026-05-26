import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { verifyToken } from "@/lib/jwt";
import { savedService } from "@/services/saved.service";
import { handleError } from "@/lib/error";

// GET /api/saved - Get all saved colleges for the authenticated user
export async function GET(request: Request) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("authToken")?.value;
    
    if (!token) {
      return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
    }

    const user = verifyToken(token) as any;
    if (!user) {
      return NextResponse.json({ success: false, message: "Invalid token" }, { status: 401 });
    }

    const colleges = await savedService.getSavedColleges(user.userId);
    return NextResponse.json({ success: true, data: colleges });
  } catch (error) {
    return handleError(error);
  }
}

// POST /api/saved - Toggle saved status for a college
export async function POST(request: Request) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("authToken")?.value;
    
    if (!token) {
      return NextResponse.json({ success: false, message: "Unauthorized" }, { status: 401 });
    }

    const user = verifyToken(token) as any;
    if (!user) {
      return NextResponse.json({ success: false, message: "Invalid token" }, { status: 401 });
    }

    let body;
    try {
      body = await request.json();
    } catch (error) {
      return NextResponse.json({ success: false, message: "Invalid request body" }, { status: 400 });
    }

    const { collegeId } = body;

    if (!collegeId) {
      return NextResponse.json({ success: false, message: "collegeId is required" }, { status: 400 });
    }

    const result = await savedService.toggleSavedCollege(user.userId, collegeId);
    return NextResponse.json({ success: true, data: result });
  } catch (error) {
    return handleError(error);
  }
}
