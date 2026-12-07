const VIMEO_API = "https://api.vimeo.com";

export interface VimeoVideoDetails {
  id: string;
  name: string;
  duration?: number;
  downloadUrl: string | null;
  filename: string;
  sizeBytes: number | null;
}

interface VimeoApiFile {
  link?: string;
  quality?: string;
  type?: string;
  size?: number;
  width?: number;
  height?: number;
}

interface VimeoApiResponse {
  name?: string;
  duration?: number;
  download?: VimeoApiFile[];
}

export async function getVimeoVideoDetails(
  videoId: string
): Promise<VimeoVideoDetails> {
  const token = process.env.VIMEO_ACCESS_TOKEN;

  if (!token) {
    throw new Error(
      "Vimeo is not configured yet. Add VIMEO_ACCESS_TOKEN to your server environment."
    );
  }

  const response = await fetch(
    `${VIMEO_API}/videos/${encodeURIComponent(videoId)}?fields=name,duration,download`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: "application/vnd.vimeo.*+json;version=3.4",
      },
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    }
  );

  if (response.status === 401 || response.status === 403) {
    throw new Error(
      "Vimeo could not authorize this request. Check your personal access token and its scopes."
    );
  }

  if (response.status === 404) {
    throw new Error(
      "Vimeo video was not found or your token does not have permission to access it."
    );
  }

  if (!response.ok) {
    throw new Error(`Vimeo API request failed (${response.status}).`);
  }

  const video = (await response.json()) as VimeoApiResponse;
  const files = Array.isArray(video.download) ? video.download : [];

  // Vimeo supplies time-limited download links only when the account,
  // video permissions, and token scopes allow downloading.
  const availableFile = files
    .filter((file) => typeof file.link === "string" && file.link.startsWith("https://"))
    .sort((a, b) => {
      const rank = (quality?: string) =>
        quality === "hd" ? 3 : quality === "sd" ? 2 : quality === "mobile" ? 1 : 0;
      return rank(b.quality) - rank(a.quality);
    })[0];

  const name = (video.name || `Vimeo video ${videoId}`)
    .replace(/[\\/:*?"<>|]/g, "")
    .trim();

  const extension =
    availableFile?.type?.includes("mp4") || availableFile?.link
      ? ".mp4"
      : ".mp4";

  return {
    id: videoId,
    name,
    duration: video.duration,
    downloadUrl: availableFile?.link || null,
    filename: `${name || `vimeo-${videoId}`}${extension}`,
    sizeBytes:
      typeof availableFile?.size === "number" ? availableFile.size : null,
  };
}
