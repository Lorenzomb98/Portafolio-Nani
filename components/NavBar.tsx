"use client";

import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/still", label: "Still" },
  { href: "/motion", label: "Motion" },
  { href: "/commercial", label: "Commercial" },
  { href: "/contact", label: "Contact" },
];

export default function NavBar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-black/10 bg-white/95 backdrop-blur">
      <div className="container-max flex flex-col items-center gap-3 py-6 text-center">
        <Link
          href="/"
          className="text-3xl font-display tracking-[0.4em] uppercase"
        >
          NANI STUDIO
        </Link>
        <p className="text-[0.65rem] uppercase tracking-[0.35em] text-neutral-500">
          Photography & Motion
        </p>
        <button
          aria-label="Toggle Menu"
          className="sm:hidden mt-1 inline-flex items-center gap-2 rounded-full border border-black/20 px-4 py-2 text-xs uppercase tracking-[0.3em]"
          onClick={() => setOpen((v) => !v)}
        >
          Menu
          <span className="relative flex h-2 w-4 flex-col justify-between">
            {[0, 1, 2].map((line) => (
              <span key={line} className="block h-px w-full bg-black" />
            ))}
          </span>
        </button>
        <ul className="hidden w-full flex-wrap justify-center gap-8 text-xs uppercase tracking-[0.35em] sm:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="transition hover:text-neutral-500"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {open && (
        <ul className="sm:hidden border-t border-black/10 bg-white">
          {navLinks.map((l) => (
            <li key={l.href} className="container-max py-3 text-center">
              <Link
                href={l.href}
                className="block uppercase tracking-[0.35em] text-sm"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
