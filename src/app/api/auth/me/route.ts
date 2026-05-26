import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { authService } from "@/services/auth.service";
import { handleError, AppError } from "@/lib/error";

export async function GET(req: NextRequest) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("authToken")?.value;

    if (!token) {
      throw new AppError("No session token provided", 401);
    }

    const user = await authService.getCurrentUser(token);

    return NextResponse.json({
      success: true,
      user,
    });
  } catch (error) {
    return handleError(error);
  }
}
