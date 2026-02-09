import { NextResponse } from "next/server";
import { serverApi } from "@/lib/axios/server";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const response = await serverApi.post(`/assessments/${id}/evaluate`);

    return NextResponse.json(
      {
        message: response.data.message,
        data: response.data.data,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { message: "An error occurred while evaluating assessment" },
      { status: 500 }
    );
  }
}
