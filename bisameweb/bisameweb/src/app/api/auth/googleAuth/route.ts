import axios from "axios";
import { NextResponse } from "next/server";

export const POST = async (request: Request) => {
  try {
    // Get parameters
    const body = await request.text();
    if (!body) {
      return NextResponse.json({ error: "Missing parameter" }, { status: 400 });
    }

    console.log(body);
    console.log(body);
    console.log(body);

    const data = {
      accessToken: body,
      fcmToken: null,
      referralCode: null,
    };

    // Configure apiUrl
    const baseUrl = process.env.NEXT_PUBLIC_AUTH_API_BASE_URL;
    const authUrl = process.env.NEXT_PUBLIC_GOOGLE_LOGIN_API_URL;

    // Run checks for missing url
    if (!baseUrl || !authUrl) {
      return NextResponse.json(
        { error: "Missing environment variable" },
        { status: 500 }
      );
    }

    // Concatenate urls
    const apiUrl = `${baseUrl}${authUrl}`;

    const response = await axios.post(apiUrl, data);
    console.log(response);

    if (!response.data) {
      return NextResponse.json(
        { error: "Error occurred posting data" },
        { status: 500 }
      );
    }

    // Check if token is present in the data
    let headers: Record<string, string> | undefined = undefined;
    const token = response.data.data.token;

    if (token) {
      const cookie = `auth-token=${encodeURIComponent(
        token
      )}; HttpOnly; Path=/; Max-Age=${
        60 * 60 * 24 * 7
      }; SameSite=Strict; Secure`;
      headers = { "Set-Cookie": cookie };
    }

    return NextResponse.json(response.data, headers ? { headers } : undefined);
  } catch (error) {
    console.error("API Error:", error);
    console.error("Error details:", {
      message: error instanceof Error ? error.message : "Unknown error",
      response: axios.isAxiosError(error) ? error.response?.data : undefined,
      status: axios.isAxiosError(error) ? error.response?.status : undefined,
    });

    if (axios.isAxiosError(error)) {
      return NextResponse.json(
        {
          success: false,
          message: error.response?.data?.message || "Failed to login.",
          error: error.response?.data || error.message,
        },
        { status: error.response?.status || 500 }
      );
    }
    let errorMessage = "Unknown error";
    if (error instanceof Error) {
      errorMessage = error.message;
    }
    return NextResponse.json(
      { success: false, message: "Server error", error: errorMessage },
      { status: 500 }
    );
  }
};
