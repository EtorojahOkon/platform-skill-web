import { NextRequest, NextResponse } from "next/server";
import axios, { AxiosError } from "axios";

export async function POST(request: NextRequest) {
  const baseUrl = process.env.API_BASE_URL;

  if (!baseUrl) {
    return NextResponse.json(
      { error: "API_BASE_URL is not configured" },
      { status: 500 }
    );
  }

  try {
    const body = await request.json();
    const { email, password } = body;

    const response = await axios.post(
      `${baseUrl}/login`,
      { email, password },
      {
        headers: {
          Accept: "application/json",
        },
      }
    );

    const responseData = response.data;
    const { message, data } = responseData;

    const { token, token_expiry_time, user } = data;

    if (!token) {
      return NextResponse.json(
        { error: "Invalid response from server" },
        { status: 500 }
      );
    }

    const expiryDate = new Date(token_expiry_time);
    const now = new Date();
    const maxAge = Math.floor((expiryDate.getTime() - now.getTime()) / 1000);

    const nextResponse = NextResponse.json(
      {
        message,
        data: { user },
      },
      { status: 200 }
    );

    nextResponse.cookies.set("access_token", token, {
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge,
    });

    return nextResponse;
  } catch (error) {
    if (error instanceof AxiosError && error.response?.status === 422) {
      return NextResponse.json(
        { errors: error.response.data.errors },
        { status: 422 }
      );
    }
    
    return NextResponse.json(
      { error: "An error occurred during login" },
      { status: 500 }
    );
  }
}
