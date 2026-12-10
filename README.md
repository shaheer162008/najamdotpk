# najam.pk — Najam Saeed Personal Brand Site

A clean, modular, mobile-responsive Next.js 16 (App Router + TypeScript + Tailwind CSS v4) personal brand and portfolio site for Najam Saeed (`najam.pk`). Pure frontend UI/UX with zero backend or API dependencies.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Cache Components, Partial Prefetching, React 19, React Compiler)
- **Styling:** Tailwind CSS v4 with custom brand design tokens in [`src/app/globals.css`](src/app/globals.css)
- **Typography:** `Bricolage Grotesque` (400, 600, 800) via `next/font/google`
- **Icons:** Official Font Awesome 7.3.1 Free React components (`@fortawesome/react-fontawesome`, solid, regular, and brand packs — configured in [`.font-awesome.md`](.font-awesome.md))
- **Motion:** GPU-accelerated scroll reveals (`Reveal`), animated numeric counters (`AnimatedCounter`), top scroll progress bar (`ScrollProgress`), and interactive playable voice waveform — all respecting `prefers-reduced-motion`

## Pages & Routes

| Route | Description |
| --- | --- |
| `/` | Home — Above-the-fold Cobalt split hero with arched photo slot & playable voice waveform, interactive "Interview me. Right now." Q&A panel, animated metrics strip, selected work cards (TalkifAI, LabCloud, ZeroHR), wins & losses timeline, testimonials, and recent writing thumbnails |
| `/work` | Work — Featured case studies with real screenshots (TalkifAI, LabCloud), Chatify `100,000+` banner, filterable 9-project showcase (`AI Products`, `Automation & OSS`, `Concepts`) with real screenshots and accessible project detail modals |
| `/ventures` | Ventures — Full startup record featuring the LabCloud Acquisition Spotlight (`70+` labs as HealthCloud) plus honest founder stories for TalkifAI, Orion, and Artistica |
| `/about` | About — Complete career timeline, 2×2 Signal Yellow tech stack panel (highlighting `Claude Code`), and headline certifications |
| `/certifications` | Certifications — All 21 verified credentials (5 headline + 16 course certificates) with local `/certs/*.pdf` files and official Coursera verification links |
| `/blog` | Blog — "Field notes." with interactive category filter pills, featured split card, and real WebP title cover images on every post |
| `/blog/[slug]` | Blog Article Reader — Statically prerendered dynamic routes (`generateStaticParams` + `generateMetadata`) with full cover title image, key takeaways, structured writing, pricing tables, share/copy-link button, and next-article card |
| `/hire` | Hire me — Availability banner with Calendly, WhatsApp, and Résumé CTAs, 2×2 service cards, one-click Copy Email, and client-side contact form |
| `/design` | Design guide — Complete 12-color palette, Bricolage Grotesque typography specimens, button states, spacing/radius rules, and logo/favicon showcase |

## Project Structure

```text
public/
  ├── Najam_Saeed_Resume.pdf       # Local downloadable résumé PDF
  ├── blog/                        # Real WebP title/cover images for blog posts
  ├── certs/                       # All 20 local verified certificate PDFs
  ├── projects/                    # Real project screenshots (ZeroHR, JobScout, Chatify, VisaWise, etc.)
  └── ventures/                    # Real venture screenshots (TalkifAI, HealthCloud, Orion, Artistica)
src/
  ├── app/
  │   ├── globals.css              # Brand tokens, focus outlines, waveform & motion keyframes
  │   ├── icon.svg                 # Voice-wave "N" SVG favicon
  │   ├── layout.tsx               # Root layout (Bricolage Grotesque, Font Awesome SSR CSS, ScrollProgress)
  │   ├── page.tsx                 # Home (/)
  │   ├── work/page.tsx            # Work (/work)
  │   ├── ventures/page.tsx        # Ventures (/ventures)
  │   ├── about/page.tsx           # About (/about)
  │   ├── certifications/page.tsx  # All 21 Certifications (/certifications)
  │   ├── blog/page.tsx            # Blog listing (/blog)
  │   ├── blog/[slug]/page.tsx     # Dynamic static blog article reader (/blog/[slug])
  │   ├── hire/page.tsx            # Hire me (/hire)
  │   └── design/page.tsx          # Design guide & brand showcase (/design)
  ├── components/
  │   ├── motion/                  # AnimatedCounter, Reveal, ScrollProgress
  │   ├── ui/                      # CopyEmailButton
  │   ├── layout/                  # BrandLogo, Container, Footer, Navbar, PageHero
  │   ├── home/                    # HomeHero, InterviewSection, MetricsStrip, SelectedWork, TestimonialsSection, VoiceWaveform, WinsLossesTimeline, WritingPreview
  │   ├── work/                    # ChatifyBanner, ConceptsCta, FeaturedCaseStudies, ProjectCardsGrid
  │   ├── ventures/                # VenturesShowcase
  │   ├── about/                   # CertificationsSection, ExperienceSection, TechStackSection
  │   ├── certifications/          # AllCertificationsList
  │   ├── blog/                    # BlogCoverImage, BlogPostsList, SharePostButton
  │   ├── hire/                    # ContactFormSection, ServicesSection
  │   └── design/                  # ButtonShowcase, ColorPaletteGrid, LogoFaviconShowcase, ShapeAndSpace, TypographySpecimen
  └── data/
      └── siteData.ts              # Centralized typed content, media paths, ventures, certifications & articles
```

## Updating Blog Cover Images

Each entry in `BLOG_POSTS` inside [`src/data/siteData.ts`](src/data/siteData.ts) accepts optional `coverImage` and `coverAlt` fields. Drop any image (`.webp`, `.png`, `.jpg`, or `.svg`) into `public/blog/` and point `coverImage` to `/blog/your-image.webp`. If `coverImage` is omitted, `BlogCoverImage` renders a brand-styled typographic fallback.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Scripts

- `npm run dev` — Start the local development server
- `npm run build` — Run TypeScript checks and build the production bundle
- `npm run start` — Serve the production build
- `npm run lint` — Run ESLint
