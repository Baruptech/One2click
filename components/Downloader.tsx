"use client";

import { useState } from "react";
import VideoPreview from "./VideoPreview";

interface VideoInfo {
  title: string;
  filename: string;
  extension?: string;
  sizeFormatted: string;
  contentType?: string | null;
  downloadAvailable: boolean;
  url: string;
}

export default function Downloader() {
  const [url, setUrl] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [videoInfo, setVideoInfo] = useState<VideoInfo | null>(null);
  const [status, setStatus] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setVideoInfo(null);
    setStatus(null);

    if (!url.trim()) {
      setError("Please enter a video URL.");
      return;
    }

    setIsLoading(true);
    setStatus("Validating URL...");

    try {
      // Step 1: Validate
      const validateRes = await fetch("/api/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: url.trim() }),
      });

      const validateData = await validateRes.json();

      if (!validateData.valid) {
        setError(validateData.reason || "Invalid URL.");
        setIsLoading(false);
        setStatus(null);
        return;
      }

      setStatus("Retrieving video information...");

      // Step 2: Get info
      const infoRes = await fetch("/api/video/info", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: validateData.normalizedUrl }),
      });

      const infoData = await infoRes.json();

      if (!infoRes.ok || infoData.error) {
        setError(infoData.error || "Could not retrieve video information.");
        setIsLoading(false);
        setStatus(null);
        return;
      }

      setVideoInfo(infoData);
      setStatus(null);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = async () => {
    if (!videoInfo) return;

    setIsDownloading(true);
    setError(null);

    try {
      const res = await fetch("/api/download", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: videoInfo.url }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.error || "Download failed.");
        setIsDownloading(false);
        return;
      }

      // Trigger browser download
      const link = document.createElement("a");
      link.href = data.downloadUrl;
      link.download = videoInfo.filename || "video.mp4";
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setStatus("Download started in your browser.");
    } catch {
      setError("Failed to start download.");
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative">
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Paste a direct video URL (https://.../*.mp4)"
            className="w-full px-5 py-4 pr-32 rounded-2xl bg-black-surface border border-border-grey text-white placeholder:text-muted-grey focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-all text-base"
            disabled={isLoading}
            autoComplete="off"
            spellCheck={false}
          />
          <button
            type="submit"
            disabled={isLoading}
            className="absolute right-2 top-1/2 -translate-y-1/2 px-5 py-2.5 rounded-xl bg-gold hover:bg-gold-light text-black font-semibold text-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? "Working..." : "Check"}
          </button>
        </div>
      </form>

      {/* Status / Loading */}
      {status && (
        <div className="mt-4 flex items-center gap-2 text-gold text-sm animate-fade-in">
          <svg
            className="animate-spin h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            />
          </svg>
          {status}
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="mt-4 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-sm animate-fade-in">
          {error}
        </div>
      )}

      {/* Preview */}
      {videoInfo && (
        <VideoPreview
          info={videoInfo}
          onDownload={handleDownload}
          isDownloading={isDownloading}
        />
      )}
    </div>
  );
}
