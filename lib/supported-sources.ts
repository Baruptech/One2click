/**
 * One2click currently supports only direct video file URLs.
 * This registry makes the supported-source concept explicit
 * and ready for future authorized integrations.
 */

export interface SupportedSource {
  id: string;
  name: string;
  description: string;
  domains: string[];
  supportsMetadata: boolean;
  supportsDirectDownload: boolean;
  notes: string;
}

export const SUPPORTED_SOURCES: SupportedSource[] = [
  {
    id: "direct-file",
    name: "Direct Video File",
    description:
      "Any publicly accessible HTTPS URL that points directly to a video file.",
    domains: ["*"],
    supportsMetadata: true,
    supportsDirectDownload: true,
    notes:
      "Supported extensions: .mp4, .webm, .mov, .mkv, .m4v, .avi, .ogv. No DRM, no authentication, no platform pages.",
  },
];

export function getSupportedSourcesInfo(): string {
  return SUPPORTED_SOURCES.map(
    (s) => `• ${s.name}: ${s.description}`
  ).join("\n");
}
