import { NextRequest, NextResponse } from "next/server";
import { validateVideoUrl } from "@/lib/url-validator";
import { checkRateLimit, getClientIp } from "@/lib/security";

export async function POST(request: NextRequest) {
  try {
    const ip = getClientIp(request);
    const rate = checkRateLimit(ip);

    if (!rate.allowed) {
      return NextResponse.json(
        {
          valid: false,
          reason: "Too many requests. Please wait a moment and try again.",
        },
        { status: 429 }
      );
    }

    const body = await request.json();
    const { url } = body;

    if (!url) {
      return NextResponse.json(
        { valid: false, reason: "URL is required." },
        { status: 400 }
      );
    }

    const result = validateVideoUrl(url);

    return NextResponse.json({
      ...result,
      remainingRequests: rate.remaining,
    });
  } catch {
    return NextResponse.json(
      { valid: false, reason: "Invalid request body." },
      { status: 400 }
    );
  }
}
