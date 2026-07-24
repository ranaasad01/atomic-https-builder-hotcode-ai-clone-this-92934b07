# AGENTS.md

Project conventions for AI agents and humans editing this codebase.

## Original request
https://builder.hotcode.ai Clone this

## Goal
Build a glass-futuristic AI website builder landing page cloning builder.hotcode.ai with hero, demo bar, features, how-it-works, preview showcase, pricing, testimonials, FAQ, and footer.

## Project type
landing-page

## Design system — match this exactly
- Color tokens: `--background: #0f0f0f`, `--primary: #7c3aed`, `--accent: #a855f7`, `--foreground: #ffffff`, `--muted: #94a3b8`, `--border: #2d2d4e`, `--brand-primary: #7c3aed`, `--brand-accent: #a855f7`, `--brand-border: #2d2d4e`

## Existing components — reuse these, don't create near-duplicates
- Footer (components/Footer.tsx)
- LanguageToggle (components/LanguageToggle.tsx)
- LocaleProvider (components/LocaleProvider.tsx)
- Navbar (components/Navbar.tsx)

## Existing i18n namespaces
Every translation key must be namespaced (`hero.title`, never a bare `title`) so two components never collide on the same catalog slot. Reuse one of these, or pick a new, distinct name:
`cta`, `cta-final`, `demo-bar`, `faq`, `features`, `footer`, `hero`, `how-it-works`, `howItWorks`, `nav`, `navbar`, `preview-showcase`, `pricing`, `testimonials`, `why`

When editing or adding pages: preserve the design system above, reuse existing components and the shared nav data file, and keep the established structure and tone.
