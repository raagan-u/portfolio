# Portfolio Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

> **Status: shipped.** This plan was implemented on `main`. It was then extended in conversation, so the final site differs from the tasks below in these ways:
> - "How I work" became **"What I've worked with"** (`WorkedWith.vue`): grouped chips, every item with an icon (`src/assets/tech/`), plus Design & product and Exploring for fun groups.
> - The name is Satoshi **Bold 700**, with a letter-by-letter entrance, a wave every 8s, and a **language switcher** (`src/data/languages.js`, clicks, alphabetical, "* languages I know").
> - The nav is sticky, shows "Currently at Garden Finance", highlights the active section, and a **scroll progress line** was added (`ScrollProgress.vue`, `useScrollSpy.js`).
> - **Motion** was added across the page, with a route fade in `App.vue`.
> - **SimplMempl** was added to More work; its order starts with Particle-PartiSync, then zAppIt.
> - The "Built because…" lines for ctrld and Twelvestrings are now Raagan's own words. The About bio is still the drafted version.
> - Verification was by build and browser only; no test framework was added.

**Goal:** Replace the terminal-style home/about/projects with one calm, scrolling "product builder" page in blush-and-cocoa, leaving FroMH untouched.

**Architecture:** `/` renders a new `Home.vue` that composes small section components. Content lives in one data module. A tiny `useReveal` composable handles scroll fade-ins. Global tokens in `style.css` are replaced; FroMH keeps its own scoped tokens and fonts. The old About/Projects pages, dark mode and typing composable are deleted.

**Tech Stack:** Vue 3 (`<script setup>`), Vue Router 4, Vite 7, Tailwind v4 (kept, used sparingly; most styling is scoped CSS on the tokens). Fonts: Satoshi (Fontshare), Fraunces (Google Fonts).

**Spec:** `docs/superpowers/specs/2026-11-27-portfolio-redesign-design.md`. **Approved visual reference:** `.superpowers/brainstorm/56879-1795789769/content/hero-work-v5.html` (gitignored, local only; open it in a browser and match it).

**Testing note:** the project has no test framework and this is a visual change, so no test harness is added (YAGNI). Each task is verified by `npx vite build` succeeding, specific greps, and a visual check with `npm run dev` against the reference mockup.

## Global Constraints

- Palette tokens: bg `#fbf3ee`, ink `#3a2e2b`, muted `#8a766d`, rule `#e6d3c8`, rose `#c98f84`, rose-deep `#a96f64`, sage `#9fb3a0`, card `#f6e9e0`.
- **No black anywhere** (no `#000`, no dark mode). No pixel font, no `_` cursor, no typing animation, no decorative circle, no location text.
- Type: Satoshi for name, nav, labels, tags, body. Fraunces (light) for hero statement, the learning line, section titles, project titles. Name is **"Raagan U" on one line**, Satoshi weight 900, tight tracking, "U" in rose.
- Learning line, exact text, under the label "What the last two years taught me", no quote marks, no attribution: `Ownership gets a product built. Purpose and care take it a step further.`
- Hero eyebrow: `Product builder`. Hero statement: `I build products that mean something to the people they're for, from the first question to the shipped app.` with "mean" in italic rose-deep. Arc line: `Research → Design → Build → Review`.
- No invented metrics or outcomes anywhere.
- Routes: `/` is the single portfolio page; `/about` redirects to `/#about`; `/projects` redirects to `/#work`; `/fromh` unchanged.
- Respect `prefers-reduced-motion` (no reveal animation, no smooth scroll). Layout must work from 320px wide with no horizontal scroll.
- FroMH page must render exactly as before.
- Commits end with `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>`.

## Review Focus

1. **FroMH regression:** `/fromh` looks identical after the global `style.css` rewrite (its own `.fromh-page` background, fonts and `← Raagan's portfolio` link still work). Pinned in Task 1 and Task 6.
2. **320px width:** the single-line name must not overflow or wrap at 320px. Pinned in Task 3.
3. **Satoshi fails to load (Fontshare blocked/offline):** fallback stack keeps the page readable (`Satoshi, "Helvetica Neue", Arial, sans-serif`). Pinned in Task 1.
4. **Old URLs:** visiting `/about` and `/projects` lands on the right section, not a blank page. Pinned in Task 1.
5. **Missing links:** ctrld has no GitHub; the card must render with only its two links, and projects without `live` must not render an empty link. Pinned in Task 4.

---

## File Structure

- Modify: `src/style.css` (tokens, fonts, base), `index.html` (drop dark-mode script), `src/router.js`, `src/pages/Home.vue` (becomes a composer).
- Create: `src/composables/useReveal.js`; `src/data/site.js`; `src/components/SiteNav.vue`, `HeroSection.vue`, `LearningSection.vue`, `FeaturedWork.vue`, `ProjectVisual.vue`, `HowIWork.vue`, `MoreWork.vue`, `AboutSection.vue`, `FromhDoor.vue`.
- Delete: `src/pages/About.vue`, `src/pages/Projects.vue`, `src/components/HomeContent.vue`, `src/composables/useTheme.js`, `src/composables/useTypeOnScroll.js`, `src/assets/tech_stack/`, `src/assets/current/`, `src/assets/tech_stack/elderberry.gif` (all unreferenced after the rewrite; verified only About.vue used them).

---

### Task 1: Foundations (tokens, fonts, no dark mode, reveal, redirects)

**Files:**
- Modify: `src/style.css`, `index.html`, `src/router.js`
- Create: `src/composables/useReveal.js`

**Interfaces:**
- Produces: CSS custom properties `--bg --ink --muted --rule --rose --rose-deep --sage --card`; font utility classes `.font-display` (Fraunces) and default body Satoshi; `useReveal(rootRef: Ref<HTMLElement|null>): void` which adds class `is-in` to every `[data-reveal]` inside `rootRef` as it enters the viewport.

- [ ] **Step 1: Replace `src/style.css`.** Keep the Tailwind import line. Import Satoshi via `@import url('https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700,900&display=swap');` and Fraunces from Google Fonts (weights 300/400/600/800 as used by the reference). Define the tokens above on `:root` using the Global Constraints values. Remove the `html.dark` block, the DotGothic16 import/class and the old `--border/--shadow/--fg`. Base: `body` uses Satoshi with the fallback stack from Review Focus 3, `background: var(--bg)`, `color: var(--ink)`, `-webkit-font-smoothing: antialiased`. Add `html { scroll-behavior: smooth }` wrapped in `@media (prefers-reduced-motion: no-preference)`. Add `[data-reveal]` styles: `opacity:0; transform:translateY(14px); transition: opacity .8s ease, transform .8s ease` and `.is-in` resetting both, all inside `@media (prefers-reduced-motion: no-preference)` (so reduced-motion users see content immediately). Remove `#app { height: 100vh }` if it breaks page scroll height; keep `margin:0`.

- [ ] **Step 2: Remove the dark-mode bootstrap `<script>` from `index.html`.** Keep the title `Raagan U`.

- [ ] **Step 3: Implement `useReveal(rootRef)` in `src/composables/useReveal.js`.** On `onMounted`, if `IntersectionObserver` is missing or reduced motion is requested, add `is-in` to all `[data-reveal]` immediately; otherwise observe each (`threshold: 0.12`) and unobserve after it is in. Disconnect on `onBeforeUnmount`.

- [ ] **Step 4: Update `src/router.js`.** Replace the `/about` and `/projects` routes with `{ path: '/about', redirect: '/#about' }` and `{ path: '/projects', redirect: '/#work' }`; drop the About/Projects imports. Keep the `scrollBehavior`, but when `to.hash` is set return `{ el: to.hash, behavior: 'smooth' }`.

- [ ] **Step 5: Verify.** Run `npx vite build`. Expected: succeeds (it will fail until Task 6 only if Home still imports deleted files; it does not yet, so it should pass). Run `grep -rn "dark\|dotgothic" src/style.css index.html`. Expected: no output. Run `npm run dev`, open `/fromh`, compare against the current look (beige paper, same fonts, back link present). Expected: unchanged. Then open `/about` and `/projects`. Expected: both redirect to `/` (sections arrive in later tasks).

- [ ] **Step 6: Commit** `feat: new tokens, fonts, reveal composable, route redirects` (stage the four files).

---

### Task 2: Content module

**Files:**
- Create: `src/data/site.js`

**Interfaces:**
- Produces, all named exports:
  - `featured: Array<{ id: string, no: string, title: string, kind: 'ctrld'|'strings'|'seri', blurb: string, why: string, tags: string[], links: Array<{ label: string, href: string, external: boolean }> }>` in order ctrld, twelvestrings, seri.
  - `more: Array<{ id: string, title: string, description: string, tech: string[], github: string, contracts?: Array<{ name: string, address: string, network: string, explorer: string }> }>`: zAppIt, JavaCard Playground, Wallet-rs, Garden-TUI, Particle-PartiSync.
  - `contributions: Array<{ id: string, title: string, description: string, tech: string[], github: string }>`: Merry, Blockchain.
  - `howIWork: Array<{ title: string, text: string }>` (five entries).
  - `socials: Array<{ label: string, href: string }>` (GitHub, LinkedIn, Instagram, Email).

- [ ] **Step 1: Write `site.js`.** Copy facts verbatim from `src/pages/Projects.vue` (descriptions, tech, github, live, contract addresses) for Twelvestrings, Seri, zAppIt, JavaCard Playground, Wallet-rs, Garden-TUI, Particle-PartiSync, Merry, Blockchain; copy socials/email from `src/pages/About.vue`. For ctrld, `blurb` is the FroMH copy: `A wallet that helps people keep the financial promises they make to themselves, with spending pacts, stakes, and trusted accountability before money moves.` Links: `Discover ctrld` → `https://tryctrld.xyz/` (external), `Read on FroMH` → `/fromh` (internal, `external: false`); no GitHub. Twelvestrings links: `Visit` → `https://twelvestrings.xyz`, `GitHub`. Seri links: `GitHub` only.
- [ ] **Step 2: `why` lines and `howIWork` copy are drafts for Raagan to approve.** Use these exact drafts and mark them with a `// DRAFT: Raagan to review` comment:
  - ctrld why: `Built because money apps track what you did, not what you meant to do.`
  - Twelvestrings why: `Built because practice tools felt like homework, and I wanted one that felt like playing.`
  - Seri why: `Built so that no bots and no insiders decide what something is worth.`
  - howIWork: Research `Before anything is built, I look at who it's for and whether the problem is real.` / UI/UX `I design the flows and the interface myself, so the product feels like one thing.` / Build `I build the apps end to end, across web, mobile and chain.` / Review `Backend is where I'm strongest, so I review it closely and keep it honest.` / Found `I've started and shipped my own products, and I'm building more.`
- [ ] **Step 3: Verify.** `node --input-type=module -e "import('./src/data/site.js').then(m=>console.log(m.featured.length,m.more.length,m.contributions.length,m.howIWork.length,m.socials.length))"`. Expected: `3 5 2 5 4`.
- [ ] **Step 4: Commit** `feat: portfolio content module`.

---

### Task 3: Nav, hero, learning line

**Files:**
- Create: `src/components/SiteNav.vue`, `HeroSection.vue`, `LearningSection.vue`

**Interfaces:**
- Consumes: tokens and `data-reveal` from Task 1.
- Produces: components with no props. `SiteNav` anchors: `#work`, `#how`, `#about`, plus `<RouterLink to="/fromh">FroMH ↗</RouterLink>`. Section ids used by later tasks: `work`, `how`, `about`.

- [ ] **Step 1: `SiteNav.vue`.** Left: `Raagan U` linking to `#top`. Right: Work, How I work, About, FroMH ↗ in small uppercase Satoshi with letter-spacing, muted colour, ink on hover. Below 760px hide the link row and show only the name plus a single `Menu`-free fallback: keep the three anchors visible as a compact row under the name (no hamburger; YAGNI).
- [ ] **Step 2: `HeroSection.vue`.** Eyebrow, `<h1>` containing `Raagan <span>U</span>` on one line (`white-space: nowrap`, `font: 900 clamp(48px, 11vw, 150px) / .9 Satoshi`, `letter-spacing: -.045em`, span in `--rose`), statement, arc line, and a pill button `See the work ↓` linking `#work`. Copy exactly from Global Constraints. Add `id="top"`.
- [ ] **Step 3: `LearningSection.vue`.** Full-width band with top and bottom 1px `--rule` borders, small uppercase label `What the last two years taught me`, then a Fraunces light paragraph (`clamp(26px, 3.4vw, 42px)`, centered, max-width 760px) with the exact learning line.
- [ ] **Step 4: Verify.** Temporarily mount the three in `Home.vue` (replace its content) and run `npm run dev`. At 1280px and at 320px (browser devtools): name stays on one line, no horizontal scroll. Compare against `hero-work-v5.html`. Run `npx vite build`. Expected: passes.
- [ ] **Step 5: Commit** `feat: nav, hero and learning sections`.

---

### Task 4: Featured work

**Files:**
- Create: `src/components/FeaturedWork.vue`, `src/components/ProjectVisual.vue`

**Interfaces:**
- Consumes: `featured` from `src/data/site.js`.
- Produces: `ProjectVisual` takes prop `kind: 'ctrld'|'strings'|'seri'` and renders the matching panel; `FeaturedWork` renders `<section id="work">` with the heading `Selected work` and the sub-label `Three of the things I'm proudest of`, one alternating card per entry.

- [ ] **Step 1: `ProjectVisual.vue`.** Recreate the three panels from the reference: ctrld (pale blue `#eef2fb`, "ctrld" in blue `#1754eb`, definition `a wallet that actually helps you stick to your budget.`, small `Type · Define · Commit`), strings (tan `#efe4d4`, five hairlines, large light serif `XII`), seri (pale green `#e8efe8`, three concentric rings, `find the fair price`). Panels are decorative: `aria-hidden="true"`.
- [ ] **Step 2: `FeaturedWork.vue`.** Card = two columns (visual + copy), second card mirrored, collapsing to one column under 760px. Copy column: `no` label, Fraunces title, blurb, italic Fraunces `why`, tag pills, links row. Links with `external: true` open in a new tab with `rel="noopener noreferrer"`; internal links use `RouterLink`. Render a link only if it exists in the data (no empty anchors). Add `data-reveal` to each card.
- [ ] **Step 3: Verify.** Mount below the learning section temporarily. Check: ctrld card shows exactly two links and no GitHub; Seri shows only GitHub; no empty `<a>` in the DOM (`document.querySelectorAll('a:not([href])').length` is `0` in devtools). Cards match the reference at desktop and 375px. `npx vite build` passes.
- [ ] **Step 4: Commit** `feat: featured work section`.

---

### Task 5: How I work, more work, about, FroMH door

**Files:**
- Create: `src/components/HowIWork.vue`, `MoreWork.vue`, `AboutSection.vue`, `FromhDoor.vue`

**Interfaces:**
- Consumes: `howIWork`, `more`, `contributions`, `socials` from `src/data/site.js`.
- Produces: sections with ids `how`, `more`, `about`.

- [ ] **Step 1: `HowIWork.vue`** (`id="how"`). Heading `How I work`; five rows (title in Fraunces, text in Satoshi) separated by `--rule` hairlines, no icons or logos.
- [ ] **Step 2: `MoreWork.vue`.** Heading `More work`; a compact two-column list (one column under 760px) of `more` entries (title, one-line description, tech as muted text, GitHub link). For Particle-PartiSync render its `contracts` inside a native `<details><summary>Deployed contracts</summary>…</details>` with explorer links built as `explorer + address`. Then a smaller `Contributions` group with `contributions`.
- [ ] **Step 3: `AboutSection.vue`** (`id="about"`). Heading `About`; this draft bio, marked `<!-- DRAFT: Raagan to review -->`: `I'm Raagan. I research, design and build products, and backend is where I'm strongest. If you're hiring, or backing early products, I'd like to talk.` Followed by social links as plain text links (`socials`), email as `mailto:`. No logos.
- [ ] **Step 4: `FromhDoor.vue`.** Closing band: Fraunces quote `The most personal is the most creative.` with attribution `Martin Scorsese, as quoted by Bong Joon-ho`, a line `FroMH is where I build the things I want to exist.` and a pill link `Visit FroMH` to `/fromh`.
- [ ] **Step 5: Verify.** Mount all four after FeaturedWork temporarily. Expand the contracts `details`; each explorer link ends with the full address. `npx vite build` passes.
- [ ] **Step 6: Commit** `feat: how I work, more work, about and FroMH door`.

---

### Task 6: Compose, clean up, final verification

**Files:**
- Modify: `src/pages/Home.vue`
- Delete: files listed under File Structure

**Interfaces:**
- Consumes: every component above and `useReveal`.

- [ ] **Step 1: Rewrite `Home.vue`.** `<script setup>` imports the components and calls `useReveal(root)` on a root ref. Template order: SiteNav, HeroSection, LearningSection, FeaturedWork, HowIWork, MoreWork, AboutSection, FromhDoor. Remove all old Home code (theme toggle, Garden Finance SVG, steps).
- [ ] **Step 2: Delete** `src/pages/About.vue`, `src/pages/Projects.vue`, `src/components/HomeContent.vue`, `src/composables/useTheme.js`, `src/composables/useTypeOnScroll.js`, `src/assets/tech_stack/`, `src/assets/current/`. Run `grep -rnE "useTheme|useTypeOnScroll|tech_stack|assets/current|dotgothic|rock_eyebrow|vine_boom" src index.html`. Expected: no output.
- [ ] **Step 3: Verify.** `npx vite build` passes with no warnings about missing files. Run `npm run dev` and check: (a) `/` against `hero-work-v5.html` at 1280px and 375px; (b) `/about` and `/projects` redirect to the right sections; (c) `/fromh` unchanged and its back link returns to `/`; (d) with devtools "prefers-reduced-motion: reduce" emulated, everything is visible with no fade; (e) grep for black: `grep -rniE "#000\b|#000000|black" src --include=*.vue --include=*.css` returns nothing outside `FromH.vue`; (f) tab through the page and confirm links show a visible focus ring (add `:focus-visible { outline: 2px solid var(--rose-deep); outline-offset: 3px }` globally if missing).
- [ ] **Step 4: Commit** `feat: assemble redesigned portfolio and remove legacy pages`. Do not push.

---

## Self-review

- **Spec coverage:** hero (T3), palette/type/no dark mode (T1), learning line (T3), featured ctrld/Twelvestrings/Seri (T2, T4), how I work (T5), more work and contributions (T5), about/links (T5), FroMH door with Scorsese quote (T5), routing and redirects (T1), FroMH untouched (T1, T6), mockup gate (satisfied: v5 approved), logo grids removed (T6). No gaps.
- **Type consistency:** `featured`, `more`, `contributions`, `howIWork`, `socials` and section ids `work`, `how`, `about` are defined in T2/T3 and used identically later; `useReveal` defined in T1 and consumed in T6.
- **Left open on purpose:** draft copy (why lines, How I work, About bio) is flagged for Raagan's review before anything is pushed.
