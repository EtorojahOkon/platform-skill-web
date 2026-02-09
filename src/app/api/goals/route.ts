import { NextResponse } from "next/server";
import { serverApi } from "@/lib/axios/server";

export async function GET() {
  try {
    const response = await serverApi.get("/goals");

    return NextResponse.json(
      {
        message: response.data.message,
        data: {
          goals: response.data.data.goals,
        },
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { message: "An error occurred while fetching goals" },
      { status: 500 }
    );
  }
}
