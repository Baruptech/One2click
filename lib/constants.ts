export const APP_NAME = "One2click";
export const APP_DESCRIPTION =
  "Simple, secure, and authorized video downloader. Download videos you own or have permission to save — in one click.";

export const SUPPORTED_EXTENSIONS = [
  ".mp4",
  ".webm",
  ".mov",
  ".mkv",
  ".m4v",
  ".avi",
  ".ogv",
] as const;

export const MAX_URL_LENGTH = 2048;

// Simple in-memory rate limit (per IP, resets on cold start)
export const RATE_LIMIT = {
  windowMs: 60 * 1000, // 1 minute
  maxRequests: 20,
};

export const ALLOWED_MIME_TYPES = [
  "video/mp4",
  "video/webm",
  "video/quicktime",
  "video/x-matroska",
  "video/x-m4v",
  "video/avi",
  "video/ogg",
];
