# TAM Trading Competition — Portal Frontend Design

## Goal
Frontend-only application portal for the Traders at Michigan (TAM) Trading Competition.
Visual reference: mhacks.org (polish, serif display type, paper sections) — simplified, not copied.
No cursor-follower effect. Must not look templated / "vibecoded".

## Stack
Next.js (App Router) + React + TypeScript, bun. Hand-written CSS Modules + global design tokens.
No Tailwind/shadcn. Room to add games + leaderboard routes later.

## Pages
- `/` Home/About: nav (logo, About/Format/Timeline/FAQ, Apply), hero (italic serif headline, date/place),
  About, Format cards, Timeline, FAQ accordion, closing CTA, footer.
- `/apply`: mock "Continue with Google" card -> application form -> submitted state ("one application per account").
  State is local only; real auth / persistence / one-application rule come later.

## Visual system
- Palette: paper #FAF7F0, beige #EFE7D8, ink #2A2823, moss #56664A, blush #E6B9AC.
- Type: Instrument Serif (display, italic), Inter Tight (body).
- Paper grain overlay, faint dot grid on beige sections, gentle scroll fade-ins.
- Decoration: hand-drawn line-art flowers (variant A), slow sway. Decoration is a swappable
  `Backdrop` variant so other motifs can be tried later.

## Content
All copy in `src/content/site.ts` (placeholders for now).

## Out of scope
Real Google OAuth, database, apply-once enforcement, games, leaderboard.
