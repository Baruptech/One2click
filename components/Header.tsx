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

  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="border-b border-white/[0.06] bg-[#080808]/80 backdrop-blur-2xl supports-[backdrop-filter]:bg-[#080808]/70">
        <div className="mx-auto flex h-[52px] max-w-5xl items-center justify-between px-4 sm:h-14 sm:px-6">
          {/* Brand */}
          <Link
            href="/"
            className="group flex items-center gap-2.5 transition-opacity hover:opacity-90"
          >
            <div className="relative h-7 w-7 overflow-hidden rounded-lg ring-1 ring-gold/30 transition-all group-hover:ring-gold/60 sm:h-8 sm:w-8">
              <Image
                src="/icons/icon-192.png"
                alt="One2click"
                fill
                className="object-cover"
                priority
                sizes="32px"
              />
            </div>
            <span className="text-[15px] font-semibold tracking-tight text-white sm:text-base">
              One<span className="text-gold">2</span>click
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 sm:flex">
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative rounded-md px-3 py-1.5 text-[13px] font-medium transition-colors ${
                    active
                      ? "text-gold"
                      : "text-muted-grey hover:text-white"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute inset-x-3 -bottom-[13px] h-px bg-gold" />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}
