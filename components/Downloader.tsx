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

function LoadingSkeleton() {
  return (
    <div className="mt-8 animate-fade-in">
      <div className="rounded-2xl border border-border-grey bg-black-surface p-6 sm:p-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
          <div className="h-28 w-full shrink-0 animate-pulse rounded-xl bg-white/[0.04] sm:h-32 sm:w-48" />
          <div className="min-w-0 flex-1 space-y-4">
            <div className="space-y-2">
              <div className="h-5 w-3/4 animate-pulse rounded bg-white/[0.06]" />
              <div className="h-4 w-1/2 animate-pulse rounded bg-white/[0.04]" />
            </div>
            <div className="flex gap-2">
              <div className="h-7 w-14 animate-pulse rounded-full bg-white/[0.04]" />
              <div className="h-7 w-20 animate-pulse rounded-full bg-white/[0.04]" />
            </div>
            <div className="h-11 w-full animate-pulse rounded-xl bg-gold/10 sm:w-40" />
          </div>
        </div>
      </div>
    </div>
  );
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

      setStatus("Fetching video details...");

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
    setStatus("Preparing download...");

    try {
      const res = await fetch("/api/download", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: videoInfo.url }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.error || "Download failed.");
        setStatus(null);
        setIsDownloading(false);
        return;
      }

      const link = document.createElement("a");
      link.href = data.downloadUrl;
      link.download = data.filename || videoInfo.filename || "video.mp4";
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setStatus("Download started in your browser.");
      setTimeout(() => setStatus(null), 4000);
    } catch {
      setError("Failed to start download.");
      setStatus(null);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-2xl">
      <form onSubmit={handleSubmit}>
        <div className="relative">
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Paste a direct video URL or Vimeo link"
            className="w-full rounded-2xl border border-border-grey bg-black-surface px-5 py-4 pr-28 text-base text-white placeholder:text-muted-grey/70 transition-all focus:border-gold/50 focus:outline-none focus:ring-2 focus:ring-gold/20 disabled:opacity-60"
            disabled={isLoading}
            autoComplete="off"
            spellCheck={false}
          />
          <button
            type="submit"
            disabled={isLoading}
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-xl bg-gold px-5 py-2.5 text-sm font-semibold text-black transition-all hover:bg-gold-light disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Check
              </span>
            ) : (
              "Check"
            )}
          </button>
        </div>
      </form>

      {/* Status */}
      {status && !isLoading && (
        <div className="mt-4 flex items-center gap-2 text-sm text-gold animate-fade-in">
          <svg className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {status}
        </div>
      )}

      {/* Loading status while fetching */}
      {isLoading && status && (
        <div className="mt-4 flex items-center gap-2 text-sm text-gold animate-fade-in">
          <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          {status}
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="mt-4 animate-fade-in rounded-xl border border-red-500/25 bg-red-500/10 px-4 py-3 text-sm text-red-300">
          {error}
        </div>
      )}

      {/* Skeleton while loading */}
      {isLoading && <LoadingSkeleton />}

      {/* Preview */}
      {!isLoading && videoInfo && (
        <VideoPreview
          info={videoInfo}
          onDownload={handleDownload}
          isDownloading={isDownloading}
        />
      )}
    </div>
  );
}
