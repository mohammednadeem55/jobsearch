# Jobsearch

**AI chat-first interview prep for IT job seekers in India.** Pick a real job, prepare for that exact company and role, practise mock interviews, and apply with a resume tailored to it.

![The Jobsearch home: chat in the middle, navigation on the left, dashboard on the right](docs/screenshots/desktop-home.png)

| Landing page | Applications | Job page | Mobile |
| --- | --- | --- | --- |
| ![Landing page](docs/screenshots/desktop-landing.png) | ![Applications list](docs/screenshots/desktop-applications.png) | ![Job details with apply panel](docs/screenshots/desktop-jobs-fe-1.png) | ![Home on a phone](docs/screenshots/mobile-home.png) |

> **Status: early MVP.** Everything is mocked: sign-in, AI replies, jobs and applications. There is no backend yet. Your progress (saved jobs, prep progress, profile, layout) is kept in your browser's local storage.

## Features

**Chat-first home**
- Ask anything, or start from suggested prompts. Replies come with quick-reply chips and rich cards: job matches, prep packs, tailored resume versions, your applications.
- Copy, rate (helpful / not helpful) and edit-and-resend your last message.

**Mock interview mode**
- Question-by-question rounds with a progress bar, an optional pausable answer timer, hints, and feedback with a score after every answer.
- A scorecard at the end, with strengths, areas to practise, and "Practise weak areas".
- Voice answers using the browser's speech recognition (Chrome, Edge and Safari; not Firefox).

**Prepare**
- Mock interviews, domain knowledge, how to talk in interviews (with example answers), job prep packs, skill gaps and a resume builder.

**Jobs and applications**
- Browse jobs by domain and apply with a tailored resume.
- Track every application by status (applied, pending, needs prep, interview), with a timeline for each.

**Dashboard**
- Next-interview countdown, application stats that expand in place, "Needs your attention" items with Done / Snooze / Undo, and a profile checklist with inline "Add a skill".

**Workspace**
- A Cmd/Ctrl+K command menu to jump to any page, job or application, or run an action.
- Collapsible sidebar (icon rail) and dashboard (stat rail). Your choice is remembered without a flash on load.
- A fixed app shell: only the panes scroll, never the whole page.
- Route-level loading skeletons, an error screen with retry, and busy states on buttons.

**Accessibility**
- Built to WCAG 2.2 AA. axe reports 0 violations on all 16 pages, with panels expanded or collapsed and on mobile.
- Full keyboard support and visible focus. Reflows down to 320px wide. Honours reduced motion.
- Single-key shortcuts can be switched off.

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router, Cache Components) with React 19 and TypeScript
- Tailwind CSS v4, with design tokens in CSS
- No UI library: components, icons and motion are built in this repo
- Plus Jakarta Sans via `next/font`

## Getting started

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
npm run lint
```

**Demo sign-in:** on `/login` or `/signup`, any details work, or press **Continue with demo account**. Nothing is sent anywhere.

## Project structure

```
src/
  app/                    Routes only; pages compose components
    layout.tsx            Root html, font, metadata, saved-layout script
    globals.css           Design tokens (@theme), base styles, animations
    (marketing)/          Public pages with site header and footer: /, /login, /signup
    (app)/                Signed-in pages inside the app shell
      home/               Chat + dashboard
      applications/       List and [id] detail
      jobs/               List and [id] detail
      notifications/, profile/, prepare/[feature]/
      loading.tsx files   Route skeletons; error.tsx shows a retry screen
  components/
    ui/                   Design-system building blocks (see below)
    app/                  App shell: AppShell, SideNav, UserMenu, CommandMenu, ShortcutsDialog, HomeView, AppPage
    chat/                 ChatWorkspace, ChatCards, Composer, InterviewBar, ChatMessage
    dashboard/            DashboardPanel, DashboardRail, StatGrid, AttentionList, UpcomingInterview, ProfileCompletion
    applications/, jobs/, prepare/, profile/, notifications/, auth/
    marketing/, layout/   Landing sections; site header, footer, page header
  data/                   Mock data and local-storage stores (swap for API calls later)
  lib/                    Helpers: session, events, panels, speech, local stores, hooks
docs/screenshots/         Screenshots used in this README
```

**Adding a feature**
1. Create `src/components/<feature>/` with an `index.ts`, built from `@/components/ui`.
2. Add a route at `src/app/(app)/<route>/page.tsx`, wrapped in `AppPage`, plus a `loading.tsx` using `PageSkeleton`.
3. Put any mock data in `src/data/`.
4. Add the link to `src/components/app/SideNav.tsx`, and to `CommandMenu.tsx` if it should be searchable.

## Design system

Tokens live in `src/app/globals.css` (`@theme`) and are used as Tailwind classes such as `bg-brand-700`, `text-ink-600` and `border-border`.

- **Colour:**
  - White backgrounds, with near-white `#FAFBFC` for distinguished surfaces.
  - One blue (`#2563EB`) for primary actions, links, focus and active states.
  - Headings in `#0F172A`.
  - Muted semantic tones: success (green), warning/needs prep (amber), danger (red), accent (violet, for Prepare).
  - All text meets 4.5:1 contrast.
- **Type:** Plus Jakarta Sans on one scale: `display`, `h1`, `h2`, `h3`, `lead`, `body`, `small`, `caption`. Body text is 15px or larger, and nothing is below 12px.
- **Icons:** one hand-drawn set at 1.5px stroke (`ui/Icon.tsx`). Icons are grey, and blue only when active.
- **Components (`src/components/ui`):** Button / ButtonLink (with loading state), Card, Badge / StatusPill, TextField, Tabs (UnderlineTabs, SegmentedControl), Tooltip, Toaster, EmptyState, Avatar, Kbd, ProgressBar, ProgressRing, Skeleton, Spinner, Logo, Container, SkipLink, VisuallyHidden.

## Keyboard shortcuts

| Keys | Action |
| --- | --- |
| ⌘K / Ctrl+K | Open the command menu |
| ⌘B / Ctrl+B | Collapse or expand the sidebar |
| ⌘. / Ctrl+. | Hide or show the dashboard |
| ? | Show keyboard shortcuts |
| / | Jump to the message box |
| Enter | Send a message |
| Shift+Enter | New line in a message |
| Esc | Close a menu or dialog, or cancel an edit |

`?` and `/` are single-key shortcuts and can be turned off in the shortcuts dialog.

## Roadmap

- Real accounts and sign-in
- Backend and database for jobs, applications and profiles
- A real AI interviewer, with server-side voice
- Emailing the tailored resume to companies
- Payments: about $2 per interview prep pack
- Automated tests and CI

## License

No license has been chosen yet. All rights reserved until one is added.
