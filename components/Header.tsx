"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";

type NavLink = { label: string; href: string };

export default function Header({
  badge,
  links,
}: {
  badge?: string;
  links: NavLink[];
}) {
  const [open, setOpen] = useState(false);

  return (
    <header className="relative py-5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2">
          <Link href="/" className="flex shrink-0 items-center gap-2">
            <Image
              src="/images/vaxora-icon-white.svg"
              alt=""
              width={40}
              height={40}
              className="h-10 w-10 shrink-0"
            />
            <span className="text-2xl font-black tracking-tight sm:text-3xl">
              VAXORA
            </span>
          </Link>
          {badge && (
            <span className="ml-1 hidden shrink-0 rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-[#1446e8] sm:inline-block">
              {badge}
            </span>
          )}
        </div>

        <nav className="hidden items-center gap-6 whitespace-nowrap text-sm font-medium text-ink/80 lg:flex">
          {links.map((l) => (
            <Link key={l.label} href={l.href} className="hover:text-ink">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="#pricing"
            className="rounded-full border border-ink/15 px-4 py-2 text-sm font-semibold hover:bg-ink/5"
          >
            Hear our Sparkly
          </a>
          <a
            href="https://calendly.com/getvaxora-info/vaxora-demo"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[#1446e8] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0f36c0]"
          >
            Book a demo
          </a>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <a
            href="https://calendly.com/getvaxora-info/vaxora-demo"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[#1446e8] px-3.5 py-2 text-sm font-semibold text-white hover:bg-[#0f36c0]"
          >
            Book a demo
          </a>
          <button
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink/15"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="absolute inset-x-0 top-full z-20 mt-2 rounded-2xl border border-ink/10 bg-white p-4 shadow-lg lg:hidden">
          <nav className="flex flex-col gap-1 text-sm font-medium text-ink/80">
            {links.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-2 py-2 hover:bg-ink/5 hover:text-ink"
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="mt-3 flex items-center gap-3 border-t border-ink/10 pt-3">
            <a
              href="#pricing"
              onClick={() => setOpen(false)}
              className="flex-1 rounded-full border border-ink/15 px-4 py-2 text-center text-sm font-semibold hover:bg-ink/5"
            >
              Hear our Sparkly
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
