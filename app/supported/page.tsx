import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Supported sources",
};

export default function SupportedPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-20">
      <div className="mb-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-muted-grey hover:text-gold transition-colors"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Back
        </Link>
      </div>

      <h1 className="text-3xl sm:text-4xl font-bold text-white mb-3">
        What is supported
      </h1>
      <p className="text-muted-grey mb-10 leading-relaxed">
        One2click only works with sources that can be handled in an authorized way.
      </p>

      <div className="bg-black-surface border border-border-grey rounded-2xl p-6 sm:p-8 space-y-6">
        <div>
          <h2 className="text-white font-semibold mb-3 flex items-center gap-2">
            <span className="text-gold">✓</span> Direct video files
          </h2>
          <ul className="space-y-2 text-sm text-muted-grey">
            <li className="flex items-start gap-2">
              <span className="text-gold mt-0.5">•</span>
              HTTPS links ending in .mp4, .webm, .mov, .mkv, .m4v, .avi, .ogv
            </li>
            <li className="flex items-start gap-2">
              <span className="text-gold mt-0.5">•</span>
              Publicly accessible files (no login, DRM, or paywall)
            </li>
          </ul>
        </div>

        <div className="border-t border-border-grey pt-6">
          <h2 className="text-white font-semibold mb-3 flex items-center gap-2">
            <span className="text-gold">✓</span> Vimeo (authorized)
          </h2>
          <ul className="space-y-2 text-sm text-muted-grey">
            <li className="flex items-start gap-2">
              <span className="text-gold mt-0.5">•</span>
              Official Vimeo API using your own access token
            </li>
            <li className="flex items-start gap-2">
              <span className="text-gold mt-0.5">•</span>
              Only videos where the owner has enabled downloads and your token has permission
            </li>
            <li className="flex items-start gap-2">
              <span className="text-gold mt-0.5">•</span>
              Temporary download links provided by Vimeo itself
            </li>
          </ul>
        </div>

        <div className="border-t border-border-grey pt-6">
          <h2 className="text-white font-semibold mb-3 flex items-center gap-2">
            <span className="text-red-400">✗</span> Not supported
          </h2>
          <ul className="space-y-2 text-sm text-muted-grey">
            <li className="flex items-start gap-2">
              <span className="text-red-400 mt-0.5">•</span>
              YouTube, TikTok, Instagram, Facebook, Xvideos, LeakTube and similar platforms
            </li>
            <li className="flex items-start gap-2">
              <span className="text-red-400 mt-0.5">•</span>
              Protected, encrypted, private, or DRM-restricted content
            </li>
            <li className="flex items-start gap-2">
              <span className="text-red-400 mt-0.5">•</span>
              Any source that would require scraping or bypassing terms of service
            </li>
          </ul>
        </div>

        <p className="text-xs text-muted-grey/80 border-t border-border-grey pt-5">
          This design keeps the application legal, secure, and respectful of content ownership and platform terms of service.
        </p>
      </div>
    </div>
  );
}
