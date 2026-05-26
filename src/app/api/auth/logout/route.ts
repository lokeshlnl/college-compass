import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { handleError } from "@/lib/error";

export async function POST(req: NextRequest) {
  try {
    const cookieStore = await cookies();
    cookieStore.delete("authToken");

    return NextResponse.json({
      success: true,
      message: "Logged out successfully",
    });
  } catch (error) {
    return handleError(error);
  }
}
