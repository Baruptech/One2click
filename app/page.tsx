import Downloader from "@/components/Downloader";

export default function HomePage() {
  return (
    <div className="relative">
      {/* Soft background glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-0 h-[320px] w-[640px] -translate-x-1/2 rounded-full bg-gold/[0.04] blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-5xl px-4 pb-16 pt-12 sm:px-6 sm:pt-16">
        {/* Hero */}
        <section className="mb-10 text-center animate-fade-in sm:mb-12">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold/20 bg-gold/10 px-3 py-1 text-xs font-medium text-gold">
            <span className="h-1.5 w-1.5 animate-pulse-gold rounded-full bg-gold" />
            Authorized · Secure · Installable
          </div>

          <h1 className="mb-4 text-3xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.15]">
            Download videos
            <br />
            <span className="text-gold">in one click</span>
          </h1>

          <p className="mx-auto max-w-lg text-[15px] leading-relaxed text-muted-grey sm:text-base">
            Paste a direct video file URL or an authorized Vimeo link. We
            validate it, show the details, and let your browser download the
            file — only for content you own or have permission to save.
          </p>
        </section>

        {/* Downloader */}
        <section>
          <Downloader />
        </section>
      </div>
    </div>
  );
}
