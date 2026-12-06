import { NextRequest, NextResponse } from "next/server";
import { validateVideoUrl } from "@/lib/url-validator";
import { checkRateLimit, getClientIp } from "@/lib/security";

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
        { error: validation.reason || "Invalid URL." },
        { status: 400 }
      );
    }

    // For direct files we can do a lightweight HEAD request to get size / type
    // (with strict timeout and size limits)
    let contentType: string | null = null;
    let contentLength: number | null = null;
    let filename: string | null = null;

    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 8000);

      const headResponse = await fetch(validation.normalizedUrl, {
        method: "HEAD",
        signal: controller.signal,
        headers: {
          "User-Agent": "One2click/1.0 (Authorized Downloader)",
        },
        redirect: "follow",
      });

      clearTimeout(timeout);

      if (headResponse.ok) {
        contentType = headResponse.headers.get("content-type");
        const lengthHeader = headResponse.headers.get("content-length");
        if (lengthHeader) {
          contentLength = parseInt(lengthHeader, 10);
        }

        // Try to extract filename from Content-Disposition or URL
        const disposition = headResponse.headers.get("content-disposition");
        if (disposition) {
          const match = disposition.match(
            /filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/
          );
          if (match && match[1]) {
            filename = match[1].replace(/['"]/g, "");
          }
        }

        if (!filename) {
          const pathname = new URL(validation.normalizedUrl).pathname;
          filename = pathname.split("/").pop() || "video";
        }
      }
    } catch {
      // HEAD may fail (CORS, blocked, etc.) – still allow download attempt
    }

    // Basic title from filename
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
      sizeFormatted: contentLength
        ? formatBytes(contentLength)
        : "Unknown size",
      downloadAvailable: true,
      message:
        "Direct video file detected. You can download it if you have permission to do so.",
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to process the video URL." },
      { status: 500 }
    );
  }
}

function formatBytes(bytes: number): string {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB", "TB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
}
