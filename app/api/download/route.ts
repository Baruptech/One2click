import { NextRequest, NextResponse } from "next/server";
import { validateVideoUrl } from "@/lib/url-validator";
import { checkRateLimit, getClientIp } from "@/lib/security";
import { getVimeoVideoDetails } from "@/lib/vimeo";

export async function POST(request: NextRequest) {
  try {
    const rate = checkRateLimit(getClientIp(request));
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Too many requests. Please wait a moment and try again." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const url = body?.url;

    if (!url || typeof url !== "string") {
      return NextResponse.json({ error: "URL is required." }, { status: 400 });
    }

    const validation = validateVideoUrl(url);
    if (!validation.valid || !validation.normalizedUrl) {
      return NextResponse.json(
        { error: validation.reason || "Invalid or unsupported URL." },
        { status: 400 }
      );
    }

    if (validation.provider === "vimeo" && validation.videoId) {
      const video = await getVimeoVideoDetails(validation.videoId);

      if (!video.downloadUrl) {
        return NextResponse.json(
          {
            error:
              "Vimeo has not made a downloadable file available for this video. Downloads must be enabled by the owner and permitted for your account.",
          },
          { status: 403 }
        );
      }

      return NextResponse.json({
        success: true,
        downloadUrl: video.downloadUrl,
        filename: video.filename,
        provider: "vimeo",
        message: "Authorized temporary Vimeo download link created.",
      });
    }

    return NextResponse.json({
      success: true,
      downloadUrl: validation.normalizedUrl,
      message: "Authorized direct download URL ready.",
      note: "Only use this for content you own or have explicit permission to download.",
    });
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Failed to prepare download.",
      },
      { status: 500 }
    );
  }
}
