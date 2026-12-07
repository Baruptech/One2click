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
        { error: validation.reason || "Invalid URL." },
        { status: 400 }
      );
    }

    if (validation.provider === "vimeo" && validation.videoId) {
      const video = await getVimeoVideoDetails(validation.videoId);
      return NextResponse.json({
        success: true,
        url: validation.normalizedUrl,
        title: video.name,
        filename: video.filename,
        extension: ".mp4",
        contentType: "video/mp4",
        sizeBytes: video.sizeBytes,
        sizeFormatted: video.sizeBytes
          ? formatBytes(video.sizeBytes)
          : "Provided by Vimeo when available",
        downloadAvailable: Boolean(video.downloadUrl),
        provider: "vimeo",
        message: video.downloadUrl
          ? "Vimeo provided an authorized, temporary download link."
          : "Vimeo did not provide a download link. The video owner may have disabled downloads or your account may not have access.",
      });
    }

    let contentType: string | null = null;
    let contentLength: number | null = null;
    let filename: string | null = null;

    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 8000);
      try {
        const headResponse = await fetch(validation.normalizedUrl, {
          method: "HEAD",
          signal: controller.signal,
          headers: { "User-Agent": "One2click/1.0 (Authorized Downloader)" },
          redirect: "follow",
        });

        if (headResponse.ok) {
          contentType = headResponse.headers.get("content-type");
          const lengthHeader = headResponse.headers.get("content-length");
          if (lengthHeader) contentLength = parseInt(lengthHeader, 10);

          const disposition = headResponse.headers.get("content-disposition");
          if (disposition) {
            const match = disposition.match(/filename[^;=\n]*=(([\'"]).*?\2|[^;\n]*)/);
            if (match?.[1]) filename = match[1].replace(/[\'"]/g, "");
          }

          if (!filename) {
            filename =
              new URL(validation.normalizedUrl).pathname.split("/").pop() ||
              "video";
          }
        }
      } finally {
        clearTimeout(timeout);
      }
    } catch {
      // Some hosts do not support HEAD. The direct URL can still be attempted.
    }

    const title =
      filename?.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " ") ||
      "Video File";

    return NextResponse.json({
      success: true,
      url: validation.normalizedUrl,
      title,
      filename: filename || "video" + (validation.extension || ".mp4"),
      extension: validation.extension,
      contentType,
      sizeBytes: contentLength,
      sizeFormatted: contentLength ? formatBytes(contentLength) : "Unknown size",
      downloadAvailable: true,
      provider: "direct-file",
      message:
        "Direct video file detected. Download only content you own or are authorized to save.",
    });
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Failed to process the video URL.",
      },
      { status: 500 }
    );
  }
}

function formatBytes(bytes: number): string {
  if (bytes === 0) return "0 B";
  const sizes = ["B", "KB", "MB", "GB", "TB"];
  const index = Math.floor(Math.log(bytes) / Math.log(1024));
  return (
    parseFloat((bytes / Math.pow(1024, index)).toFixed(2)) +
    " " +
    sizes[index]
  );
}
