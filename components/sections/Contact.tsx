"use client";

import { useState } from "react";
import { Mail, Linkedin, Github, MapPin, ArrowUpRight, Copy, Check } from "lucide-react";
import { profile } from "@/lib/data/profile";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Contact() {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <section id="contact" className="relative py-28 lg:py-36">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"
      />

      <div className="container-tight">
        <SectionHeading
          eyebrow="Contact"
          accent="pink"
          title="Let's build something useful."
          description="Open to consulting engagements, AI advisory, and collaborations across the GCC and beyond. Reach out through any of the channels below."
        />

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* Email */}
          <div className="card-surface group relative flex flex-col gap-4 p-6">
            <div className="flex items-start justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-pink-500/10 text-pink-200 ring-1 ring-pink-400/20">
                <Mail className="h-5 w-5" />
              </div>
              <button
                type="button"
                onClick={handleCopy}
                aria-label="Copy email"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.02] text-muted-foreground transition-colors hover:border-white/20 hover:text-white"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-emerald-300" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
              </button>
            </div>
            <div className="flex-1">
              <div className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                Email
              </div>
              <a
                href={`mailto:${profile.email}`}
                className="mt-1.5 block break-all text-sm text-white transition-colors hover:text-pink-200"
              >
                {profile.email}
              </a>
            </div>
          </div>

          {/* LinkedIn */}
          <ChannelCard
            href={profile.links.linkedin}
            icon={<Linkedin className="h-5 w-5" />}
            label="LinkedIn"
            detail="/in/Muhammad-Umair-Mohsin"
            iconStyle="bg-sky-500/10 text-sky-200 ring-sky-400/20"
          />

          {/* GitHub */}
          <ChannelCard
            href={profile.links.github}
            icon={<Github className="h-5 w-5" />}
            label="GitHub"
            detail="@umairmohsin"
            iconStyle="bg-violet-500/10 text-violet-200 ring-violet-400/20"
          />

          {/* Based in */}
          <div className="card-surface relative flex flex-col gap-4 p-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-amber-200 ring-1 ring-amber-400/20">
              <MapPin className="h-5 w-5" />
            </div>
            <div className="flex-1">
              <div className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                Based in
              </div>
              <div className="mt-1.5 font-serif text-xl leading-tight text-white">
                Riyadh, Saudi Arabia
              </div>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                GCC-wide · Remote globally
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ChannelCard({
  href,
  icon,
  label,
  detail,
  iconStyle,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
  detail: string;
  iconStyle: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="card-surface group relative flex flex-col gap-4 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-white/15 hover:bg-white/[0.025]"
    >
      <div className="flex items-start justify-between">
        <div
          className={`flex h-10 w-10 items-center justify-center rounded-xl ring-1 transition-transform duration-300 group-hover:scale-105 ${iconStyle}`}
        >
          {icon}
        </div>
        <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
      </div>
      <div className="flex-1">
        <div className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
          {label}
        </div>
        <div className="mt-1.5 break-all text-sm text-white">{detail}</div>
      </div>
    </a>
  );
}
