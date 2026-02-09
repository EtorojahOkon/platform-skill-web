import { NextResponse } from "next/server";
import { serverApi } from "@/lib/axios/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { lesson_id, task_id } = body;

    const response = await serverApi.post("/assessments", {
      lesson_id,
      task_id,
    });

    return NextResponse.json(
      {
        message: response.data.message,
        data: {
          assessment_id: response.data.data.assessment_id,
        },
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { message: "An error occurred while starting assessment" },
      { status: 500 }
    );
  }
}
