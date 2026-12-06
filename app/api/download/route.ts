import { NextRequest, NextResponse } from "next/server";
import { validateVideoUrl } from "@/lib/url-validator";
import { checkRateLimit, getClientIp } from "@/lib/security";

/**
 * Download endpoint.
 * For security and Vercel limits we do NOT proxy the video content.
 * Instead we return a validated direct URL that the browser can download.
 * This avoids turning the app into an open proxy.
 */
export async function POST(request: NextRequest) {
  try {
    const ip = getClientIp(request);
    const rate = checkRateLimit(ip);

    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Too many requests. Please wait a moment and try again." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const { url } = body;

    if (!url) {
      return NextResponse.json(
        { error: "URL is required." },
        { status: 400 }
      );
    }

    const validation = validateVideoUrl(url);

    if (!validation.valid || !validation.normalizedUrl) {
      return NextResponse.json(
        { error: validation.reason || "Invalid or unsupported URL." },
        { status: 400 }
      );
    }

    // Return the validated URL so the client can trigger a browser download
    // (using <a download> or window.location)
    return NextResponse.json({
      success: true,
      downloadUrl: validation.normalizedUrl,
      message:
        "Authorized direct download URL ready. The browser will handle the download.",
      note: "Only use this for content you own or have explicit permission to download.",
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to prepare download." },
      { status: 500 }
    );
  }
}
