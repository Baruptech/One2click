"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/how-it-works", label: "How it works" },
  { href: "/supported", label: "Supported" },
  { href: "/faq", label: "FAQ" },
];

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <header className="w-full sticky top-0 z-50">
      {/* App-style status bar feel + header */}
      <div className="bg-black/95 backdrop-blur-xl border-b border-border-grey/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="h-14 sm:h-16 flex items-center justify-between">
            {/* Logo + App name */}
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-xl overflow-hidden ring-1 ring-gold/40 group-hover:ring-gold/80 shadow-md shadow-gold/10 transition-all">
                <Image
                  src="/icons/icon-192.png"
                  alt="One2click"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-[17px] sm:text-xl font-semibold tracking-tight text-white group-hover:text-gold transition-colors">
                  One<span className="text-gold">2</span>click
                </span>
                {!isHome && (
                  <span className="text-[10px] text-muted-grey mt-0.5 hidden sm:block">
                    Authorized Downloader
                  </span>
                )}
              </div>
            </Link>

            {/* Desktop navigation */}
            <nav className="hidden sm:flex items-center gap-0.5">
              {navItems.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`px-3.5 py-2 text-sm rounded-lg transition-colors ${
                      active
                        ? "text-gold bg-gold/10"
                        : "text-muted-grey hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
