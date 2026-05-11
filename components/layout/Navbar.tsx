"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Download } from "lucide-react";
import { navLinks } from "@/lib/data/nav";
import { profile } from "@/lib/data/profile";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled ? "py-3" : "py-5",
      )}
    >
      <div
        className={cn(
          "container-tight flex items-center justify-between rounded-full border px-4 py-2 transition-all duration-300 sm:px-5",
          scrolled
            ? "border-white/10 bg-background/70 backdrop-blur-xl"
            : "border-transparent bg-transparent",
        )}
      >
        <Link
          href="#top"
          className="group flex items-center gap-2.5 text-sm font-medium text-white"
        >
          <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-cyan-400 text-[11px] font-semibold text-black ring-1 ring-white/15">
            {profile.initials}
          </span>
          <span className="hidden sm:inline">{profile.shortName}</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-3.5 py-1.5 text-sm text-muted-foreground transition-colors hover:text-white"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={profile.links.resume}
            download
            className="hidden items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.02] px-4 py-1.5 text-sm text-foreground transition-colors hover:border-white/25 hover:bg-white/[0.05] sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" /> Resume
          </a>
          <a
            href="#contact"
            className="hidden items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-sm font-medium text-black transition-colors hover:bg-white/90 md:inline-flex"
          >
            Contact
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.02] text-foreground md:hidden"
            aria-label="Toggle menu"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="container-tight mt-2 md:hidden"
          >
            <div className="rounded-2xl border border-white/10 bg-background/90 p-2 backdrop-blur-xl">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-4 py-3 text-sm text-foreground/90 hover:bg-white/[0.04]"
                >
                  {l.label}
                </a>
              ))}
              <div className="mt-1 grid grid-cols-2 gap-2 p-1">
                <a
                  href={profile.links.resume}
                  download
                  className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] py-2.5 text-sm"
                >
                  <Download className="h-3.5 w-3.5" /> Resume
                </a>
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center justify-center rounded-xl bg-white py-2.5 text-sm font-medium text-black"
                >
                  Contact
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
