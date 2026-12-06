import { SUPPORTED_EXTENSIONS, MAX_URL_LENGTH } from "./constants";

export interface ValidationResult {
  valid: boolean;
  reason?: string;
  normalizedUrl?: string;
  extension?: string;
}

/**
 * Strict server-side URL validation.
 * Only allows HTTPS direct video file URLs with known extensions.
 * Blocks private/localhost, non-HTTPS, and malformed URLs.
 */
export function validateVideoUrl(rawUrl: string): ValidationResult {
  if (!rawUrl || typeof rawUrl !== "string") {
    return { valid: false, reason: "URL is required." };
  }

  const trimmed = rawUrl.trim();

  if (trimmed.length === 0) {
    return { valid: false, reason: "URL cannot be empty." };
  }

  if (trimmed.length > MAX_URL_LENGTH) {
    return { valid: false, reason: "URL is too long." };
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return { valid: false, reason: "Invalid URL format." };
  }

  // Only HTTPS
  if (parsed.protocol !== "https:") {
    return {
      valid: false,
      reason: "Only secure HTTPS URLs are allowed.",
    };
  }

  // Block localhost and private ranges (basic SSRF protection)
  const hostname = parsed.hostname.toLowerCase();
  if (
    hostname === "localhost" ||
    hostname === "127.0.0.1" ||
    hostname === "0.0.0.0" ||
    hostname === "[::1]" ||
    hostname.startsWith("192.168.") ||
    hostname.startsWith("10.") ||
    hostname.startsWith("172.16.") ||
    hostname.startsWith("172.17.") ||
    hostname.startsWith("172.18.") ||
    hostname.startsWith("172.19.") ||
    hostname.startsWith("172.2") ||
    hostname.startsWith("172.30.") ||
    hostname.startsWith("172.31.") ||
    hostname.endsWith(".local") ||
    hostname.endsWith(".internal")
  ) {
    return {
      valid: false,
      reason: "Private or local addresses are not allowed.",
    };
  }

  // Must have a path that ends with a supported video extension
  const pathname = parsed.pathname.toLowerCase();
  const extension = SUPPORTED_EXTENSIONS.find((ext) =>
    pathname.endsWith(ext)
  );

  if (!extension) {
    return {
      valid: false,
      reason: `Only direct video files are supported (${SUPPORTED_EXTENSIONS.join(
        ", "
      )}). Platform pages (YouTube, Vimeo, etc.) are not supported.`,
    };
  }

  // Reject query strings that look like they might be used for abuse
  // (still allow normal query params for CDNs)
  if (parsed.username || parsed.password) {
    return {
      valid: false,
      reason: "URLs containing credentials are not allowed.",
    };
  }

  return {
    valid: true,
    normalizedUrl: parsed.toString(),
    extension,
  };
}
