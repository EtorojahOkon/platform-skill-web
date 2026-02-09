import { NextResponse } from "next/server";
import { serverApi } from "@/lib/axios/server";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const formData = await request.formData();

    const response = await serverApi.post(
      `/assessments/${id}/video-chunk`,
      formData
    );

    return NextResponse.json(
      {
        message: response.data.message,
        data: response.data.data,
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { message: "An error occurred while uploading video chunk" },
      { status: 500 }
    );
  }
}
