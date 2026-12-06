"use client";

import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <header className="w-full border-b border-border-grey/60 bg-black/90 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between">
        {/* Logo + App name */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-xl overflow-hidden ring-1 ring-gold/50 group-hover:ring-gold shadow-lg shadow-gold/10 transition-all">
            <Image
              src="/icons/icon-192.png"
              alt="One2click"
              fill
              className="object-cover"
              priority
            />
          </div>
          <div className="flex flex-col leading-none">
            <span className="text-lg sm:text-xl font-semibold tracking-tight text-white group-hover:text-gold transition-colors">
              One<span className="text-gold">2</span>click
            </span>
            <span className="text-[10px] text-muted-grey hidden sm:block mt-0.5">
              Authorized Downloader
            </span>
          </div>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden sm:flex items-center gap-1">
          <a
            href="#how-it-works"
            className="px-3 py-2 text-sm text-muted-grey hover:text-gold rounded-lg hover:bg-white/5 transition-colors"
          >
            How it works
          </a>
          <a
            href="#supported"
            className="px-3 py-2 text-sm text-muted-grey hover:text-gold rounded-lg hover:bg-white/5 transition-colors"
          >
            Supported
          </a>
          <a
            href="#faq"
            className="px-3 py-2 text-sm text-muted-grey hover:text-gold rounded-lg hover:bg-white/5 transition-colors"
          >
            FAQ
          </a>
        </nav>
      </div>
    </header>
  );
}
