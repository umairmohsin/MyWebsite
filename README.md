# Umair Mohsin — Portfolio

Personal portfolio for **Muhammad Umair Mohsin** — Management Consultant working at the intersection of risk & regulation, data analytics, and applied AI in the GCC.

Built as a single-page Next.js application with a Stripe-inspired dark visual direction.

---

## Stack

- **Framework:** Next.js 15 (App Router) + React 19
- **Language:** TypeScript (strict)
- **Styling:** Tailwind CSS v3
- **Animation:** Framer Motion 11
- **Icons:** lucide-react
- **Contact form:** `mailto:` — no backend, no API keys
- **Analytics:** Vercel Analytics + Speed Insights
- **Deployment:** Vercel

---

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). No environment variables needed for local dev — everything works out of the box.

---

## Project structure

```
app/
  layout.tsx           # Fonts, metadata, theme, analytics
  page.tsx             # Single-page composition
  globals.css          # Theme tokens, gradient + grid utilities
  robots.ts            # SEO
  sitemap.ts           # SEO
  not-found.tsx        # 404
components/
  layout/              # Navbar, Footer
  motion/              # Reveal, Stagger (Framer wrappers)
  sections/            # Hero, About, Experience, Projects, Capabilities, Contact
  ui/                  # Button, Badge, SectionHeading, Magnetic
lib/
  data/                # profile, experience, projects, skills, nav
  utils.ts             # cn()
public/
  Muhammad_Umair_CV.pdf  # Downloadable resume
```

---

## Editing content

All copy is centralised in `lib/data/`:

| What you edit            | File                          |
| ------------------------ | ----------------------------- |
| Name, headline, stats    | `lib/data/profile.ts`         |
| Experience timeline      | `lib/data/experience.ts`      |
| Projects & case studies  | `lib/data/projects.ts`        |
| Skills / capabilities    | `lib/data/skills.ts`          |
| Navigation links         | `lib/data/nav.ts`             |

No content lives inside JSX — every section reads from these files.

---

## Deploy to Vercel

1. Push this repo to GitHub.
2. In Vercel: **New Project → Import Git Repository → select this repo.**
3. Framework preset is auto-detected (Next.js). Leave defaults.
4. *(Optional)* Add one environment variable:

   | Key                    | Value                                                |
   | ---------------------- | ---------------------------------------------------- |
   | `NEXT_PUBLIC_SITE_URL` | Your final domain — e.g. `https://umairmohsin.com` |

5. Deploy.

The contact form opens the visitor's email app pre-filled to your inbox — no backend required.

## Analytics (free, built-in)

The site ships with **Vercel Analytics** (page views, visitors, top countries, referrers) and **Speed Insights** (Core Web Vitals). After the first deploy:

1. In the Vercel dashboard, open your project → **Analytics** tab → **Enable**.
2. Same for **Speed Insights**.

That's it — within a few hours of receiving traffic you'll see counts in the dashboard. The Hobby plan covers ~2,500 events/month at no cost.

If you ever want richer analytics, drop-in alternatives:

- **Plausible** — privacy-friendly, ~$9/mo
- **Umami** — free, self-hosted
- **Google Analytics 4** — free, but heaviest and most invasive

---

## Replacing the resume PDF

Put a new file at `public/Muhammad_Umair_CV.pdf` (same filename) and the **Download resume** button will pick it up. To use a different filename, update `profile.links.resume` in `lib/data/profile.ts`.

---

## Accessibility & performance notes

- Respects `prefers-reduced-motion` — animations collapse for users who request it.
- Skip-to-content link, semantic landmarks, focus-visible styles throughout.
- Fonts loaded via `next/font` (no layout shift, automatic preconnect).
- All sections SSR'd; only interactive widgets (filters, form, magnetic button) are client components.

---

## Licence

Personal portfolio — content © Muhammad Umair Mohsin. Code structure free to fork for your own use.
