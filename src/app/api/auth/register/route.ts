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
    
    // Proxy to backend signup endpoint
    const response = await axios.post(
      `${baseUrl}/signup`, 
      body,
      {
        headers: {
          Accept: "application/json",
        },
      }
    );

    return NextResponse.json(response.data, { status: 200 });

  } catch (error) {
    if (error instanceof AxiosError && error.response) {
      return NextResponse.json(
        error.response.data,
        { status: error.response.status }
      );
    }
    
    console.error("Registration error:", error);
    return NextResponse.json(
      { error: "An error occurred during registration" },
      { status: 500 }
    );
  }
}
