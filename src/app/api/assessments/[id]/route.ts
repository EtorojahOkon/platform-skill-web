import { NextResponse } from "next/server";
import { serverApi } from "@/lib/axios/server";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const response = await serverApi.get(`/assessments/${id}`);

    return NextResponse.json(
      {
        message: response.data.message,
        data: {
          assessment: response.data.data.assessment,
        },
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { message: "An error occurred while fetching assessment" },
      { status: 500 }
    );
  }
}
