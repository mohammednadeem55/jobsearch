# Jobsearch

AI chat-first interview prep for IT job seekers in India. This is the app foundation: layout, design tokens, core accessible components and placeholder pages.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

Built on Next.js 16 (App Router, TypeScript, Tailwind CSS v4). Next.js 16 differs from older versions; see `AGENTS.md` and `node_modules/next/dist/docs/`.

## Structure

```
src/
  app/                        Routes only. Pages compose components.
    layout.tsx                Root: <html>, fonts, skip link
    (marketing)/              Public pages with site header + footer
      page.tsx                Landing page (/)
      signup/, login/         Auth pages (mocked: submit goes to /home)
    (app)/                    Signed-in pages inside the app shell (left nav)
      home/                   Chat-first home + right-hand dashboard
      notifications/, jobs/, profile/
    globals.css               Design tokens (@theme) + base styles
  components/
    ui/                       Generic building blocks: Button, ButtonLink, Card, Badge,
                              TextField, ProgressBar, Logo, Container, SkipLink, VisuallyHidden
    layout/                   Public chrome: SiteHeader, SiteFooter, PageHeader
    marketing/                Landing page sections: Section, FeatureGrid
    auth/                     AuthForm (sign up / log in)
    app/                      Signed-in chrome: AppShell, SideNav, AppPage, HomeView
    chat/                     ChatWorkspace, ChatMessage, Composer
    dashboard/                DashboardPanel, StatGrid, AttentionList, ProfileCompletion
  data/                       Mock data (jobs, dashboard, notifications) until there's a backend
  lib/                        Helpers (cn) and site config
```

Adding a feature: create `src/components/<feature>/` with an `index.ts`, build it from `components/ui`, and add a route under `src/app/(app)/<route>/page.tsx`. Add it to the left nav in `components/app/SideNav.tsx`.

What's mocked: sign up / log in (no real accounts), chat replies (placeholder until the AI is connected: see `reply()` in `ChatWorkspace`), and all dashboard numbers (`src/data/dashboard.ts`).

## Design tokens

Defined once in `src/app/globals.css` and used as Tailwind classes (`bg-brand-700`, `text-ink-600`, `border-border-strong`, ...).

| Token | Hex | Use | Contrast on white |
| --- | --- | --- | --- |
| brand-700 | #1d4ed8 | Primary buttons, links, focus ring | 6.7:1 |
| brand-800 | #1e40af | Hover, active nav | 8.7:1 |
| brand-50 | #eff6ff | Tinted backgrounds | n/a |
| ink-900 | #0f172a | Body text, headings | 17.8:1 |
| ink-600 | #475569 | Secondary text | 7.6:1 |
| border-strong | #64748b | Form field borders | 4.8:1 |
| danger-700 | #b91c1c | Errors | 6.5:1 |

## Accessibility (WCAG 2.2 AA)

Baked into the foundation:

- Skip link as the first focusable element; one `<main>` landmark; labelled `nav`.
- Visible 3px focus ring on everything (`:focus-visible`), sticky header uses `scroll-padding-top` so focus isn't hidden (2.4.11).
- All controls at least 44px tall (target size 2.5.8).
- Form fields always have a visible label; hints and errors are linked with `aria-describedby` and `aria-invalid`.
- Current page marked with `aria-current="page"` and an underline, not colour alone.
- Chat transcript is a `role="log"` live region so new messages are announced. Enter sends, Shift + Enter adds a line.
- Mobile menu and dashboard toggles use `aria-expanded`; the menu drawer moves focus in, closes on Escape and returns focus.
- Form errors are announced next to the field, and focus moves to the first invalid field.
- `prefers-reduced-motion` respected; `lang="en-IN"` set.
- Accessible names include visible label text (2.5.3).

Checked with axe-core (WCAG 2.0–2.2 A/AA rules) on every page at desktop and mobile widths: 0 violations. Keep it that way: run an axe check (browser extension or `@axe-core/cli`) on new pages, and test with keyboard only.
