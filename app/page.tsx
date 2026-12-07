import Downloader from "@/components/Downloader";

export default function HomePage() {
  return (
    <div className="relative">
      {/* Background accent */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gold/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 pt-10 sm:pt-16 pb-16">
        {/* Hero */}
        <section className="text-center mb-10 sm:mb-14 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 border border-gold/20 text-gold text-xs font-medium mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse-gold" />
            Authorized • Secure • Installable
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-4">
            Download videos
            <br />
            <span className="text-gold">in one click</span>
          </h1>

          <p className="text-base sm:text-lg text-muted-grey max-w-xl mx-auto leading-relaxed">
            Paste a direct video file URL or an authorized Vimeo link. We
            validate it, show the details, and let your browser download the
            file — only for content you own or have permission to save.
          </p>
        </section>

        {/* Main Downloader */}
        <section>
          <Downloader />
        </section>
      </div>
    </div>
  );
}
