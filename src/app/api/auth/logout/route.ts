import { NextRequest, NextResponse } from "next/server";
import axios from "axios";

export async function POST(request: NextRequest) {
  const baseUrl = process.env.API_BASE_URL;

  if (!baseUrl) {
    return NextResponse.json(
      { error: "API_BASE_URL is not configured" },
      { status: 500 }
    );
  }

  try {
    const token = request.cookies.get("access_token")?.value;

    if (token) {
      await axios.post(
        `${baseUrl}/logout`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/json",
          },
        }
      );
    }

    const nextResponse = NextResponse.json(
      { message: "Logged out successfully" },
      { status: 200 }
    );

    nextResponse.cookies.delete("access_token");

    return nextResponse;
  } catch {
    const nextResponse = NextResponse.json(
      { error: "An error occurred during logout" },
      { status: 500 }
    );

    nextResponse.cookies.delete("access_token");

    return nextResponse;
  }
}
