# Design: Portfolio Redesign ("calm, trustworthy, product builder")

**Date:** 2026-11-27
**Scope:** Rebuild the home, about and projects experience of the Vue portfolio as one calm scrolling page with a new visual identity. FroMH (`/fromh`) is untouched apart from a link back.

## Intent and why

The site still presents Raagan as a backend engineer in a black-and-white terminal/pixel style from about two years ago. Raagan now does market research, idea brainstorming, UI/UX design, builds the apps end to end, reviews backend code (their strongest area), and founds their own products. The site must reflect that range.

Primary visitors: people hiring, and investors. First impression to create: **calm, and trust**. The user dislikes other portfolios as reference points and wants their own flavour, "just like FroMH".

## Goals

1. Hero shows **the name "Raagan U" big and bold**, with a one-line positioning statement (product builder: research → design → build → review). No typing animation.
2. A look that is light and warm: **no black, no pixel font**. People should feel better looking at it.
3. Show the care-and-meaning philosophy through the two quotes.
4. Present flagship work first: **ctrld, Twelvestrings, Seri Protocol**.
5. Show range through a grouped "What I've worked with" section, with an icon for every item, instead of a bare tech-logo grid.
6. FroMH stays its own beige/editorial product world and is linked from the portfolio as a sibling.

## Non-goals

- No invented metrics, user counts or outcomes. The FroMH series is recent; proof is craft and reasoning, and the series is described honestly as new.
- No changes to FroMH's design or content beyond a link back (already present).
- No new dependencies beyond web fonts; no state library, CMS or backend.
- No rewriting of project facts (descriptions, links) beyond editing for tone/length.

## Anti-goals (failure even if it works)

- Loud effects, heavy animation, anything that reads as showy rather than calm.
- Looking like a copy of FroMH (the two should be recognisable siblings, not twins).
- Looking like a generic template or any other portfolio.
- Dark/black surfaces or the old terminal/pixel motif creeping back.

## Constraints

- Existing stack: Vue 3, Vue Router, Vite, Tailwind v4 (`@tailwindcss/vite`). Keep it.
- FroMH uses its own scoped tokens (`--paper #f1eadc`, `--ink #211d18`, red `#873d34`, olive `#5e6750`); the new tokens must not leak into it. Today `src/style.css` defines `--bg/--fg/...` globally and the dark class; check FroMH does not depend on them.
- Must work at phone widths.
- Respect `prefers-reduced-motion`.

## Approaches considered

- **A. Rebuild in place as one scrolling page (chosen).** New tokens in `style.css`, rewrite Home/About/Projects into sections, keep router and FroMH. One coherent story and the calmest experience; most work.
- **B. Separate pages behind a persistent nav.** Conventional and allows depth, but visitors click through instead of reading one story; works against "calm".
- **C. Static mockup of the whole page first, then port.** Safest visually but builds everything twice. Used only partially: the hero and featured-work section are mocked up in the browser for approval before the Vue code is written.

## Decided design

### Visual identity (Raagan chose "C. Blush and cocoa")

- Background warm cream `#fbf3ee`; ink cocoa `#3a2e2b`; accent dusty rose `#c98f84`; secondary accent soft sage `#9fb3a0`; hairline rules `#e6d3c8`. Exact values and a muted-text token are the builder's call within this feel.
- Type: **Satoshi** (Fontshare, name in Bold 700) for the name, nav, labels, tags and body; a light serif (Fraunces, Google Fonts) for the statement, quote and project titles. The approved mockup is `.superpowers/brainstorm/56879-1795789769/content/hero-work-v5.html` (an early reference; the shipped page has since gained the language switcher, motion and the grouped toolbox).
- Generous whitespace, thin rules, pill buttons, slow fade/rise reveals in the spirit of FroMH's `data-reveal`.
- Dark mode toggle and `useTheme` are **removed**: no black, light only. (Builder's call: remove the toggle UI and `html.dark` styling; flag if FroMH needs the dark variables.)
- The `_` cursor and DotGothic16 font are dropped.

### Page structure (single scroll, anchor nav)

1. **Hero:** "Raagan U" on a single line in Satoshi Bold 700 (U in rose), letter-by-letter entrance, then a soft wave every 8 seconds; a row of six language glyphs under it with the note "* languages I know"; one-line statement; Research → Design → Build → Review line; "See the work" button. No decorative circle or location.
2. **Learning line:** "Ownership gets a product built. Purpose and care take it a step further." under the label "What the last two years taught me", revealed word by word.
3. **Selected work:** ctrld, Twelvestrings, Seri Protocol. Each has a visual, a blurb, a first-person "Built because…" line, tags and links.
4. **What I've worked with:** groups, each item with an icon: Backend, Blockchain & smart contracts, Web & mobile, Design & product (Figma, UI/UX design, Market research), and Exploring for fun (Unity, Hardware, JavaCard).
5. **More work:** Particle-PartiSync, zAppIt, SimplMempl (hand-written, no AI-generated code), JavaCard Playground, Wallet-rs, Garden-TUI, plus contributions Merry and Blockchain.
6. **About:** short bio, social links, contact.
7. **FroMH door:** link to `/fromh` with the Scorsese quote.

The nav is sticky and reads "Currently at Garden Finance ↗" on the left with Work, Worked with, About and FroMH on the right. The section in view is underlined. A thin rose progress line runs along the top of the page.

### Name languages

Six glyphs sit under the name, listed alphabetically by English name so the order implies no preference: English, Hindi, Kannada, Malayalam, Tamil, Telugu. Each glyph is the first letter of the language's own name in its own script. **Clicking** a glyph re-renders the name in that language with the letter-by-letter animation, and it stays until another glyph is clicked. The page opens in English. Spellings (confirmed by Raagan) are in `src/data/languages.js`. Small Noto font subsets load when the browser is idle. The heading's accessible label stays "Raagan U".

### Motion

Calm and purposeful, never decorative. Page-wide: fade-up reveals with small staggers, a scroll progress line, scroll-spy nav, a route fade between the portfolio and FroMH. Specific: hero name entrance and wave, word-by-word learning line, project visuals that mirror what each project does (ctrld caret, Twelvestrings plucked strings, Seri rings converging on a price), chips popping in, hover lifts. All animation is disabled under `prefers-reduced-motion`.

### Quotes

- "The most personal is the most creative." (Martin Scorsese, as quoted by Bong Joon-ho). Already the FroMH manifesto; reuse on the FroMH door section.
- Raagan's own line, final wording: "Ownership gets a product built. Purpose and care take it a step further." Shown under the small label "What the last two years taught me", as a first-person learning: no quote marks, no attribution, nothing that points a finger or sounds like advice from a sage.

### Content sources

- Twelvestrings and Seri Protocol: existing `Projects.vue` data (descriptions, github, live links).
- ctrld: not in `Projects.vue`; its facts come from the FroMH page (`FromH.vue`, "pact"/ctrld section) which the builder should read. The builder drafts the ctrld blurb from there and Raagan reviews.
- Remove the old "tech I've used / getting better at" logo grids and the `src/assets/tech_stack`, `src/assets/current` images if no longer referenced.
- Contact and social links come from the current About page (GitHub, LinkedIn, Instagram, email).

### Process gate for the build

Before porting to Vue, mock up the hero and selected-work sections in the browser and get Raagan's approval. The rest follows once those feel right.

## Resolved from the builder check

- **Mockup gate:** real, and Raagan approves. Phase 1 builds a browser mockup of hero + selected work (the palette mockup in `.superpowers/` was only a colour/mood pick, not the layout). Phase 2, the full Vue build, starts after Raagan approves it.
- **FroMH and global tokens:** verified. `FromH.vue`, `App.vue` and `main.js` do not use `--bg/--fg/--muted/--border`, `html.dark` or `useTheme`, so the globals can be replaced directly. FroMH keeps its own scoped tokens. (Builder's call: if that changes, scope the new tokens under a wrapper.)
- **ctrld links:** link to `https://tryctrld.xyz/`, and also to the FroMH page. The blurb draws on the ctrld section of `FromH.vue`: "a wallet that actually helps you stick to your budget", with the "Type. Define. Commit." flow.
- **Routing:** the portfolio becomes one page at `/`. `/about` and `/projects` redirect to `/#about` and `/#work`. Nothing else links to them. `/fromh` stays; the new nav is only on the portfolio, FroMH keeps its own header with a back link.
- **Working tree:** the deleted `rock_eyebrow.gif`/`vine_boom.mp3` and the Home.vue edits (intro removed) were intentional earlier steps in this session; Home.vue is rewritten anyway. `dist/` is build output and is ignored. `.superpowers/` is gitignored.
- **More work data:** all listed projects and contributions exist in `Projects.vue` with GitHub links; reuse as-is.

## Left to the builder

- Exact colour/type values and spacing scale, component split, exact animation timings, mobile nav pattern and favicon/title tweaks. (`useTypeOnScroll` and the dark mode were retired.)
