import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How it works",
};

const steps = [
  {
    step: "01",
    title: "Paste URL",
    desc: "Enter a direct HTTPS link ending in .mp4, .webm, .mov or other supported formats, or a Vimeo video page you are authorized to download.",
  },
  {
    step: "02",
    title: "Validate & Preview",
    desc: "We check the URL, retrieve available metadata through official channels when possible, and show you the file details.",
  },
  {
    step: "03",
    title: "Download",
    desc: "Click download. Your browser handles the transfer directly from the source or from an authorized temporary link.",
  },
];

export default function HowItWorksPage() {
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
        How it works
      </h1>
      <p className="text-muted-grey mb-10 leading-relaxed">
        One2click keeps the process simple and transparent. No account required.
      </p>

      <div className="space-y-5">
        {steps.map((item) => (
          <div
            key={item.step}
            className="bg-black-surface border border-border-grey rounded-2xl p-6 hover:border-gold/30 transition-colors"
          >
            <span className="text-gold font-mono text-sm font-medium">
              {item.step}
            </span>
            <h2 className="text-white font-semibold text-lg mt-2 mb-2">
              {item.title}
            </h2>
            <p className="text-muted-grey text-sm leading-relaxed">
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
