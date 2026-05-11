import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/lib/data/profile";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-white/5 py-12">
      <div className="container-tight flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div>
          <div className="font-serif text-lg text-white">{profile.name}</div>
          <div className="mt-1 text-sm text-muted-foreground">
            {profile.role} · {profile.location}
          </div>
        </div>
        <div className="flex items-center gap-4 text-muted-foreground">
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="transition-colors hover:text-white"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="transition-colors hover:text-white"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={profile.links.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="transition-colors hover:text-white"
          >
            <Github className="h-4 w-4" />
          </a>
          <span className="text-xs text-muted-foreground/70">
            © {year} {profile.shortName}
          </span>
        </div>
      </div>
    </footer>
  );
}
