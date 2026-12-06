"use client";

import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <header className="w-full border-b border-border-grey/60 bg-black/80 backdrop-blur-md sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-9 h-9 rounded-lg overflow-hidden ring-1 ring-gold/40 group-hover:ring-gold transition-all">
            <Image
              src="/icons/icon-192.png"
              alt="One2click"
              fill
              className="object-cover"
              priority
            />
          </div>
          <span className="text-xl font-semibold tracking-tight text-white group-hover:text-gold transition-colors">
            One<span className="text-gold">2</span>click
          </span>
        </Link>

        <nav className="hidden sm:flex items-center gap-6 text-sm text-muted-grey">
          <a
            href="#how-it-works"
            className="hover:text-gold transition-colors"
          >
            How it works
          </a>
          <a
            href="#supported"
            className="hover:text-gold transition-colors"
          >
            Supported
          </a>
          <a href="#faq" className="hover:text-gold transition-colors">
            FAQ
          </a>
        </nav>
      </div>
    </header>
  );
}
