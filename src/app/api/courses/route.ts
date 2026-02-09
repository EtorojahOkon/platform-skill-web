import { NextResponse } from "next/server";
import { serverApi } from "@/lib/axios/server";

export async function GET() {
  try {
    const response = await serverApi.get("/courses");

    return NextResponse.json(
      {
        message: response.data.message,
        data: {
          courses: response.data.data.courses,
        },
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { message: "An error occurred while fetching courses" },
      { status: 500 }
    );
  }
}
