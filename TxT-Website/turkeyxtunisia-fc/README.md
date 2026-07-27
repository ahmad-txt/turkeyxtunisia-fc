# TurkeyxTunisia FC — Official Website

Official website for **TurkeyxTunisia FC**, an EA Sports FC Pro Clubs crossplay team
(Xbox / PS5 / PC — `common-gen5`, EA Club ID `7675`).

This is a **standard Next.js 14 (App Router) + TypeScript + Tailwind** project. There is
nothing Claude-specific in it — it runs, builds and deploys exactly like any other Next.js
app, on your machine, in VS Code, via Claude Code, or however you like to work.

---

## 1. Run it locally

You need [Node.js](https://nodejs.org) 18.18+ installed.

```bash
cd turkeyxtunisia-fc
npm install
npm run dev
```

Open http://localhost:3000. The squad, stats and matches pages fetch live from EA's API
server-side, so you need an internet connection even in dev mode.

Club ID / platform live in `.env.local` (copied from `.env.example`):

```
NEXT_PUBLIC_EA_CLUB_ID=7675
NEXT_PUBLIC_EA_PLATFORM=common-gen5
```

## 2. Project structure

```
app/
  layout.tsx          Root layout: fonts, nav, footer
  page.tsx            Home page (hero + live club snapshot)
  squad/page.tsx       Squad grid
  squad/[slug]/page.tsx  Individual player profile
  matches/page.tsx     Recent match results
  stats/page.tsx       Club-wide statistics
components/
  Navbar.tsx, Footer.tsx, PlayerCard.tsx, StatCard.tsx
lib/
  ea.ts               All EA Pro Clubs API calls live here
  utils.ts            Slugs, per-game math, formatting
public/
  crest.png           Your club crest (already in place)
```

## 3. Design tokens (for consistency as you extend it)

| Token | Value | Use |
|---|---|---|
| `bg` | `#0B0A08` | Page background |
| `surface` | `#16140F` | Cards |
| `gold` | `#C9A24B` (bright `#E8C97A`, dim `#8A7134`) | Accent, taken from the crest |
| `ivory` | `#EDE7D9` | Primary text |
| `muted` | `#9C9484` | Secondary text |
| `crimson` | `#7A1F2B` | Reserved for losses/alerts — use sparingly |
| Display font | Fraunces | Headings — has the heraldic character that matches the crest |
| Body font | Inter | Everything else |
| Mono font | IBM Plex Mono | All numbers/stats, for a "data" feel |

The diagonal crossed-line motif (`.tx-divider` in `globals.css`) echoes the crossed
T/X in your crest — reuse it as a section divider wherever you add new sections.

## 4. About the EA Pro Clubs API (important)

`proclubs.ea.com/api/fc/...` is **not an official, documented EA API**. It's the same
backend EA's own site/app uses, reverse-engineered by the community. Implications:

- It can change shape or go down without warning (this has happened, sometimes for
  multiple days).
- `lib/ea.ts` is written defensively: every call fails soft (returns `null`/`[]`
  instead of crashing the page) and results are cached for 15 minutes
  (`REVALIDATE_SECONDS` in `lib/ea.ts`) so the site stays fast and doesn't hammer EA.
- If you ever see "—" or an empty state on the live site, it's almost always EA's
  API, not your code. It recovers on its own.

Useful raw endpoints if you want to explore more data to add:

```
/clubs/info?platform=common-gen5&clubIds=7675
/clubs/overallStats?platform=common-gen5&clubIds=7675
/members/career/stats?platform=common-gen5&clubId=7675
/members/stats?platform=common-gen5&clubId=7675
/clubs/matches?platform=common-gen5&clubIds=7675&matchType=leagueMatch&maxResultCount=10
/allTimeLeaderboard/search?platform=common-gen5&clubName=YourClubName
```

## 5. Competitions / VPG data (manual entry, no coding needed)

VPG has no public API, so `/competitions` shows data that **you** enter yourself
through a password-protected page at **`/admin`** — no code, no Git, just a form:
league position, points, W/D/L, goals, a free-text note, and a list of recent
results (add/remove rows freely). Click **Speichern** and it's live on
`/competitions` within a few minutes.

Behind the scenes this is stored in a tiny free database ([Supabase](https://supabase.com)).
One-time setup (10 minutes, all copy-paste, no coding):

1. Go to [supabase.com](https://supabase.com) → sign up (free) → **New project**.
   Pick any name/region/password (that password is just for their dashboard,
   unrelated to your site's admin password below).
2. Once it's created, open the **SQL Editor** (left sidebar) → **New query** →
   paste this and click **Run**:

   ```sql
   create table site_data (
     key text primary key,
     value jsonb not null,
     updated_at timestamptz default now()
   );
   ```

3. Go to **Settings → API**. You'll need two values from this page for step 5
   below: **Project URL** and the **`service_role` secret** (not the `anon` one).
4. Pick your own admin password and a long random string (for
   `ADMIN_SESSION_SECRET` — you'll never type this one in, it just needs to be
   long and random; a password generator works fine).
5. In your Vercel project: **Settings → Environment Variables**, add:

   | Name | Value |
   |---|---|
   | `SUPABASE_URL` | the Project URL from step 3 |
   | `SUPABASE_SERVICE_ROLE_KEY` | the `service_role` secret from step 3 |
   | `ADMIN_PASSWORD` | the password you chose in step 4 |
   | `ADMIN_SESSION_SECRET` | the random string you chose in step 4 |

   Redeploy after adding them (Vercel does this automatically on the next push,
   or click **Redeploy** in the dashboard).
6. Go to `yourdomain.com/admin`, log in with your `ADMIN_PASSWORD`, fill in the
   form, hit **Speichern**. Done — repeat weekly/monthly as needed.

The `service_role` key is powerful (full database access) — it's only ever
used server-side in `lib/supabase.ts` and is never sent to the browser, but
treat it like a password: don't paste it into chat, commit it to Git, or share
it outside Vercel's environment variables.

## 6. Deploy it (so it's live on your domain)

1. Push this folder to a GitHub repo (see git commands below).
2. Go to [vercel.com](https://vercel.com), sign up/in with GitHub, click **"Add New
   Project"**, and import the repo. Vercel auto-detects Next.js — no config needed.
3. In the Vercel project's **Settings → Environment Variables**, add
   `NEXT_PUBLIC_EA_CLUB_ID` and `NEXT_PUBLIC_EA_PLATFORM` (same values as `.env.local`).
4. Deploy. You'll get a `*.vercel.app` URL immediately.
5. In **Settings → Domains**, add `turkeyxtunisia.com`. Vercel will show you the DNS
   records (an A record or CNAME) to add at your domain registrar. Once DNS
   propagates (usually minutes to a few hours), your real domain goes live.

### Pushing this project to GitHub

```bash
cd turkeyxtunisia-fc
git init
git add .
git commit -m "Initial TurkeyxTunisia FC site"
git branch -M main
git remote add origin https://github.com/<your-username>/turkeyxtunisia-fc.git
git push -u origin main
```

## 7. Working on this without Claude

This is intentionally a plain, standard project so you're never dependent on any one
tool:

- **Any code editor** (VS Code, Cursor, WebStorm, ...) — just open the folder.
- **Claude Code** — point it at this folder and ask it to keep building; it'll
  understand the structure immediately since it's a normal Next.js app.
- **Any other AI coding tool** — same reasoning.
- **By hand** — everything is plain React/TypeScript/Tailwind, no exotic patterns.

## 8. What's built vs. what's left (roadmap)

Built: Home, Squad grid, Player profile, Matches, Stats overview, Competitions
(manual VPG data via `/admin`).

Not yet built (nav links exist on the Eastenderz-style reference site, add as
follow-ups, same pattern as the pages above): Club, Compare, Awards, Stadium,
Videos, News, History, Join, Contact. Each is realistically a
half-day of work reusing `StatCard`/`PlayerCard` and the `lib/ea.ts` functions
already in place (some need new `lib/ea.ts` functions, e.g. `playoffAchievements`
for Awards).
