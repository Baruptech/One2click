import Downloader from "@/components/Downloader";

export default function HomePage() {
  return (
    <div className="relative">
      {/* Background accent */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gold/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 pt-16 sm:pt-24 pb-16">
        {/* Hero */}
        <section className="text-center mb-12 sm:mb-16 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 border border-gold/20 text-gold text-xs font-medium mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse-gold" />
            Authorized • Secure • Installable
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-5">
            Download videos
            <br />
            <span className="text-gold">in one click</span>
          </h1>

          <p className="text-lg text-muted-grey max-w-xl mx-auto leading-relaxed">
            Paste a direct video file URL. We validate it, show the details,
            and let your browser download the file — only for content you own
            or have permission to save.
          </p>
        </section>

        {/* Main Downloader */}
        <section className="mb-20">
          <Downloader />
        </section>

        {/* How it works */}
        <section id="how-it-works" className="mb-20 scroll-mt-24">
          <h2 className="text-2xl font-semibold text-white text-center mb-10">
            How it works
          </h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {[
              {
                step: "01",
                title: "Paste URL",
                desc: "Enter a direct HTTPS link ending in .mp4, .webm, .mov or other supported formats.",
              },
              {
                step: "02",
                title: "Validate & Preview",
                desc: "We check the URL, retrieve available metadata, and show you the file details.",
              },
              {
                step: "03",
                title: "Download",
                desc: "Click download. Your browser handles the transfer directly from the source.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="bg-black-surface border border-border-grey rounded-2xl p-6 hover:border-gold/30 transition-colors"
              >
                <span className="text-gold font-mono text-sm font-medium">
                  {item.step}
                </span>
                <h3 className="text-white font-semibold mt-2 mb-2">
                  {item.title}
                </h3>
                <p className="text-muted-grey text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Supported */}
        <section id="supported" className="mb-20 scroll-mt-24">
          <h2 className="text-2xl font-semibold text-white text-center mb-6">
            What is supported
          </h2>
          <div className="bg-black-surface border border-border-grey rounded-2xl p-6 sm:p-8 max-w-2xl mx-auto">
            <p className="text-muted-grey text-sm leading-relaxed mb-4">
              One2click currently supports <strong className="text-white">direct video file URLs</strong> only:
            </p>
            <ul className="space-y-2 text-sm text-muted-grey">
              <li className="flex items-start gap-2">
                <span className="text-gold mt-0.5">✓</span>
                HTTPS links ending in .mp4, .webm, .mov, .mkv, .m4v, .avi, .ogv
              </li>
              <li className="flex items-start gap-2">
                <span className="text-gold mt-0.5">✓</span>
                Publicly accessible files (no login / DRM / paywall)
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-400 mt-0.5">✗</span>
                YouTube, Vimeo, TikTok, Instagram, Facebook and similar platforms
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-400 mt-0.5">✗</span>
                Protected, encrypted, or private content
              </li>
            </ul>
            <p className="mt-5 text-xs text-muted-grey/80 border-t border-border-grey pt-4">
              This design keeps the application legal, secure, and respectful of content ownership and platform terms of service.
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-24">
          <h2 className="text-2xl font-semibold text-white text-center mb-10">
            Frequently asked questions
          </h2>
          <div className="max-w-2xl mx-auto space-y-4">
            {[
              {
                q: "Can I download from YouTube?",
                a: "No. One2click only supports direct video file URLs. Platform pages that require extraction or bypass DRM / terms of service are intentionally not supported.",
              },
              {
                q: "Is this legal?",
                a: "You may only download videos you own or have explicit permission to download. The tool itself does not bypass any protections.",
              },
              {
                q: "Why does the download sometimes fail?",
                a: "Some servers block cross-origin downloads or require special headers. In those cases the browser cannot save the file even if the URL is valid.",
              },
              {
                q: "Can I install One2click as an app?",
                a: "Yes. On supported browsers (Chrome, Edge, Safari) you can install it as a Progressive Web App from the browser menu or share sheet.",
              },
            ].map((item) => (
              <details
                key={item.q}
                className="group bg-black-surface border border-border-grey rounded-xl overflow-hidden"
              >
                <summary className="px-5 py-4 cursor-pointer text-white font-medium list-none flex items-center justify-between">
                  {item.q}
                  <span className="text-gold transition-transform group-open:rotate-45 text-xl leading-none">
                    +
                  </span>
                </summary>
                <div className="px-5 pb-4 text-sm text-muted-grey leading-relaxed">
                  {item.a}
                </div>
              </details>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
