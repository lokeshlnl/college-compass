import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { reviewService } from "@/services/review.service";
import { ReviewSchema } from "@/lib/validators";
import { verifyToken } from "@/lib/jwt";
import { handleError, AppError } from "@/lib/error";

export async function POST(req: NextRequest) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("authToken")?.value;

    if (!token) {
      throw new AppError("Authentication required", 401);
    }

    const payload = verifyToken(token);
    if (!payload) {
      throw new AppError("Invalid or expired session token", 401);
    }

    const body = await req.json();
    const validatedData = ReviewSchema.parse(body);

    const review = await reviewService.addReview(payload.userId, validatedData);

    return NextResponse.json({
      success: true,
      message: "Review submitted successfully",
      review,
    });
  } catch (error) {
    return handleError(error);
  }
}
