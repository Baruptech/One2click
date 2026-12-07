import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "FAQ",
};

const faqs = [
  {
    q: "Can I download from YouTube or TikTok?",
    a: "No. One2click only supports direct video file URLs and authorized Vimeo downloads via the official API. Platform pages that require extraction or bypass terms of service are intentionally not supported.",
  },
  {
    q: "Does it support Xvideos or LeakTube?",
    a: "No. Those platforms are not supported and will not be added.",
  },
  {
    q: "How does Vimeo support work?",
    a: "One2click uses the official Vimeo API with a personal access token. Downloads only work when the video owner has enabled downloads and the token has the necessary permissions. No scraping or bypass is used.",
  },
  {
    q: "Is this legal?",
    a: "You may only download videos you own or have explicit permission to download. The tool itself does not bypass any protections or DRM.",
  },
  {
    q: "Why does the download sometimes fail?",
    a: "Some servers block cross-origin downloads or require special headers. In those cases the browser cannot save the file even if the URL is valid. For Vimeo, the owner may have disabled downloads.",
  },
  {
    q: "Can I install One2click as an app?",
    a: "Yes. On supported browsers (Chrome, Edge, Safari) you can install it as a Progressive Web App from the browser menu or share sheet.",
  },
];

export default function FaqPage() {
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
        Frequently asked questions
      </h1>
      <p className="text-muted-grey mb-10 leading-relaxed">
        Common questions about what One2click can and cannot do.
      </p>

      <div className="space-y-3">
        {faqs.map((item) => (
          <details
            key={item.q}
            className="group bg-black-surface border border-border-grey rounded-xl overflow-hidden"
          >
            <summary className="px-5 py-4 cursor-pointer text-white font-medium list-none flex items-center justify-between gap-4">
              <span>{item.q}</span>
              <span className="text-gold transition-transform group-open:rotate-45 text-xl leading-none shrink-0">
                +
              </span>
            </summary>
            <div className="px-5 pb-4 text-sm text-muted-grey leading-relaxed">
              {item.a}
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}
