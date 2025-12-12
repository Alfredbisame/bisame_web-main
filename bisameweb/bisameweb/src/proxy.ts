import { NextRequest, NextResponse } from "next/server";
import { getAuthToken } from "@/app/utils/auth";

export function proxy(request: NextRequest) {
  const token = getAuthToken(request);
  const url = request.nextUrl.clone();

  if (url.pathname.startsWith("/dashboard") && !token) {
    url.pathname = "/UserAccounts/SignIn";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard",
    "/dashboard/promotion",
    "/dashboard/manage-post",
    "/dashboard/chat-messages",
    "/dashboard/followers",
    "/dashboard/promotion",
    "/dashboard/purchases",
    "/dashboard/reviews",
    "/dashboard/saved",
    "/dashboard/settings",
    "/dashboard/trade-assurance",
  ],
};
