import { SUPPORTED_EXTENSIONS, MAX_URL_LENGTH } from "./constants";

export interface ValidationResult {
  valid: boolean;
  reason?: string;
  normalizedUrl?: string;
  extension?: string;
  provider?: "direct-file" | "vimeo";
  videoId?: string;
}

const PRIVATE_HOSTS = new Set([
  "localhost", "127.0.0.1", "0.0.0.0", "[::1]",
]);

function isPrivateHost(hostname: string): boolean {
  return (
    PRIVATE_HOSTS.has(hostname) ||
    hostname.startsWith("192.168.") ||
    hostname.startsWith("10.") ||
    /^172\.(1[6-9]|2\d|3[01])\./.test(hostname) ||
    hostname.endsWith(".local") ||
    hostname.endsWith(".internal")
  );
}

export function getVimeoVideoId(parsed: URL): string | null {
  const host = parsed.hostname.toLowerCase();
  if (
    host !== "vimeo.com" &&
    host !== "www.vimeo.com" &&
    host !== "player.vimeo.com"
  ) {
    return null;
  }

  const segments = parsed.pathname.split("/").filter(Boolean);
  let candidate: string | undefined;

  if (host === "player.vimeo.com") {
    if (segments[0] !== "video") return null;
    candidate = segments[1];
  } else {
    candidate = segments[0];
  }

  return candidate && /^\d{5,12}$/.test(candidate) ? candidate : null;
}

export function validateVideoUrl(rawUrl: string): ValidationResult {
  if (!rawUrl || typeof rawUrl !== "string") {
    return { valid: false, reason: "URL is required." };
  }

  const trimmed = rawUrl.trim();
  if (!trimmed) return { valid: false, reason: "URL cannot be empty." };
  if (trimmed.length > MAX_URL_LENGTH) {
    return { valid: false, reason: "URL is too long." };
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return { valid: false, reason: "Invalid URL format." };
  }

  if (parsed.protocol !== "https:") {
    return { valid: false, reason: "Only secure HTTPS URLs are allowed." };
  }

  if (parsed.username || parsed.password) {
    return {
      valid: false,
      reason: "URLs containing credentials are not allowed.",
    };
  }

  const hostname = parsed.hostname.toLowerCase();
  if (isPrivateHost(hostname)) {
    return {
      valid: false,
      reason: "Private or local addresses are not allowed.",
    };
  }

  const vimeoId = getVimeoVideoId(parsed);
  if (vimeoId) {
    return {
      valid: true,
      normalizedUrl: parsed.toString(),
      provider: "vimeo",
      videoId: vimeoId,
    };
  }

  const pathname = parsed.pathname.toLowerCase();
  const extension = SUPPORTED_EXTENSIONS.find((ext) =>
    pathname.endsWith(ext)
  );

  if (!extension) {
    return {
      valid: false,
      reason:
        "Supported links are direct video files or Vimeo video pages. Other platform pages are not supported.",
    };
  }

  return {
    valid: true,
    normalizedUrl: parsed.toString(),
    extension,
    provider: "direct-file",
  };
}
