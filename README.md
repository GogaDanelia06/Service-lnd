# Montavia

A bilingual (English / Georgian) architecture-studio portfolio site in Next.js.

It is built in two layers. Underneath is a faithful port of the **Utica**
(Squarespace 7.1 / Fluid Engine) template's layout system — every number
measured off the running reference at twelve viewport widths and reproduced
exactly. On top of that sits a **studio design layer**: an editorial display
scale, a mono meta voice, an asymmetric work index, theme-adaptive chrome and
line-masked type reveals.

The bottom layer is why the spacing feels right. The top layer is why it no
longer looks like a template.

```bash
pnpm install
pnpm dev
```

---

## Stack

|           |                                                            |
| --------- | ---------------------------------------------------------- |
| Framework | Next.js 15 (App Router, React 19, RSC)                     |
| Language  | TypeScript, `strict` + `noUncheckedIndexedAccess`          |
| Styling   | Tailwind CSS v4 (CSS-first `@theme`), no runtime CSS-in-JS |
| Forms     | React 19 `useActionState` + Server Actions + Zod           |
| Images    | `next/image` (AVIF/WebP), `sizes` derived from grid spans  |
| Tests     | Vitest                                                     |

Every route is statically prerendered; first-load JS is ~113 kB. The only
client components are the header (samples scroll position), the mobile nav,
the two reveal primitives, the parallax image and the contact form.

## Scripts

|                             |                                                                            |
| --------------------------- | -------------------------------------------------------------------------- |
| `pnpm dev`                  | Development server                                                         |
| `pnpm build` / `pnpm start` | Production build and serve                                                 |
| `pnpm typecheck`            | `tsc --noEmit`                                                             |
| `pnpm lint`                 | ESLint                                                                     |
| `pnpm test`                 | Vitest                                                                     |
| `pnpm assets:blur`          | Regenerate the blurred previews after changing anything in `public/images` |

## Languages

The site ships in **English** and **Georgian**, both statically prerendered.

|           |                                                                                                                                                                             |
| --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Routes    | Georgian has no prefix (`/about`), English lives under `/en` (`/en/about`). The pages are built under `/ka` and `/en`; `src/middleware.ts` serves `/about` from `/ka/about` |
| Default   | Georgian. Old `/ka/...` links redirect to the address without the prefix                                                                                                    |
| Links     | `localePath(locale, path)` adds the prefix; `getContent()` already applies it to every `href` in the dictionaries                                                           |
| Switching | One label naming the other language: **ENG** on Georgian pages, **GEO** on English ones, linking to the same page in that language                                          |
| SEO       | Per-locale `<html lang>`, a canonical per language, `hreflang` alternates and both languages in the sitemap                                                                 |

Copy lives in `src/content/en/` and `src/content/ka/` as parallel modules;
`getContent(locale)` returns one merged dictionary. Adding a third language
means adding a folder and one entry in `src/i18n/config.ts` — no component
changes.

Things that are **not** translated on purpose: image filenames, project
slugs (so URLs stay stable across languages), and the shared contact details
in `src/content/index.ts`.

### Nothing may be hardcoded in a component

Two checks enforce this, because either one alone misses half the problem:

- `src/content/dictionary.test.ts` compares the two dictionaries key by key
  and array length by array length, then scans the Georgian one for stray
  Latin copy. It catches a key you translated in one locale and forgot in the
  other.
- `leak-scan` walks the **rendered** `/ka` pages and flags any text node
  containing Latin letters that is not the brand, a number or a contact
  detail. It catches a string hardcoded in a component, which never reaches a
  dictionary at all.

The second check is what found `"What people write about the work."` sitting
in `press/page.tsx` and `"Every project is led by a partner…"` in
`our-team/page.tsx` — both invisible to the dictionary test.

Both are clean: 24 unit tests passing, 0 leaks across 10 Georgian pages.

The leak scan deliberately passes a string the moment it contains a Georgian
character, so mixed strings like `3D ვიზუალიზაცია` — where the Latin part is
the accepted term in Georgian too — do not register as untranslated.

### Georgian typography

Georgian needed three deliberate corrections, in `src/styles/georgian.css`:

- **No uppercasing.** `text-transform: uppercase` maps Mkhedruli to Mtavruli
  in modern browsers. It renders, but no Georgian site sets running text that
  way — so the mono meta voice keeps its tracking and drops the transform.
- **No negative tracking.** The display scale runs at `-0.03em` for Archivo.
  Georgian letterforms are rounder and more open; the same value closes them
  up badly. Set to `0`, with looser line-height to match.
- **Its own face.** Archivo and IBM Plex Mono have no Georgian glyphs, so
  **Noto Sans Georgian** sits in all three stacks and takes over by coverage.

Georgian also runs roughly 20–30 % longer than English. The fluid grid absorbs
it, but it is worth checking headline blocks when editing copy.

## Conventions

- **No comments in source.** Every `.ts`, `.tsx`, `.mjs` and `.css` file is
  comment-free. This README is therefore the only record of _why_ the numbers
  are what they are — the fluid type formula, the grid math, the failure modes
  the motion code guards against. Treat it as part of the source.
- **No file over 120 lines.** Anything approaching it gets split by
  responsibility rather than trimmed.

## Project layout

```
src/
  app/
    globals.css            imports styles/* only
    contact/
      actions.ts           'use server' — submit handler only
      schema.ts            Zod schema (testable, reusable client-side)
      state.ts             action-state type + initial value
    work/[slug]/           project pages, statically generated
  styles/                  tokens, base, layout, typography,
                           components, effects, motion
  components/
    fluid/                 Section + FluidGrid + FluidBlock  ← layout system
    layout/                adaptive header, mobile nav, footer
    sections/              CtaSection, PhotoCtaSection, CtaImageSection
    sections/home/         Statement, Practice, WorkIntro, Approach
    ui/                    Button, Meta/SectionLabel, Reveal, SplitText, Grain
    work/                  ProjectIndex, ProjectHeader, ProjectSpec,
                           ProjectGallery, NextProject
    contact/               ContactForm, Fields
  content/                 types + all copy and data — swap for a CMS here
  lib/                     fluid geometry, projects, useReveal,
                           useSectionTheme, useModalPanel, cn
scripts/
  make-blur.mjs            blurred previews for photos
```

---

## The layout system

`FluidBlock` takes raw Fluid Engine grid coordinates, so a design can be
transcribed 1:1 and stays verifiable against its source:

```tsx
<FluidBlock area={{ desktop: [3, 2, 9, 22], mobile: [3, 2, 9, 10] }}>
  <SplitText as="h1" text={site.tagline} className="display" />
</FluidBlock>
```

Those are `rowStart / colStart / rowEnd / colEnd`, where **line 1 is the left
gutter track** — content column 1 begins at line 2, exactly as in the source
design. Placements are asserted in development, so a coordinate transcribed
against the wrong breakpoint's grid throws with the block's label instead of
silently collapsing.

`sizesForColumn()` turns a column span into an `<Image sizes>` string, so the
browser never downloads more pixels than the grid can show.

### Two placement primitives

**`FluidSpan` is the default.** It sets only `grid-column` and lets the row
auto-flow, so a block is exactly as tall as its content:

```tsx
<FluidSpan span={{ desktop: [2, 26], mobile: [2, 10] }}>
```

The grid runs `grid-auto-flow: row dense`, so two spans with non-overlapping
columns land side by side without either one reserving a fixed height.

**`FluidBlock` pins rows explicitly** — `[rowStart, colStart, rowEnd, colEnd]`
on the raw Fluid Engine coordinate system, where line 1 is the left gutter
track. Reach for it only when a deliberate vertical offset is the point.
Placements are asserted in development, so a coordinate transcribed against
the wrong breakpoint's grid throws with the block's label.

Pinning rows is what produced the dead space this design shipped with: a block
spanning rows 3→9 reserves that height whether or not its content fills it,
and the numbers get worse the moment copy changes length — Georgian runs
20–30 % longer than English. Measured before the switch: 426 px of slack in
one CTA, 406 px beside an image, 86 px under a statistics row, and a hard 90 px
gap between a heading and the body beneath it.

**Section labels always span the full content width.** With dense packing, a
narrow label leaves its row half-free and the _next_ free block slides up
beside it — on the home page the body paragraph jumped up next to the `(02)`
label instead of sitting beside its heading. A full-width label closes the row.

### One rule worth knowing

**Width comes from the grid; height comes from `aspect-ratio`.** Never the
other way round. Pinning height first — `h-full` on an aspect-ratio box — lets
the media compute its _width_ from its height and escape the grid entirely.
That bug shipped an image 21px past the right edge of the viewport during
development.

### Section heights

Only sections that are _meant_ to be tall carry a `min-height`:

| height   | padding-block | min-height |
| -------- | ------------- | ---------- |
| `hero`   | `3.4vmax`     | `100svh`   |
| `small`  | `3.3vmax`     | —          |
| `medium` | `6.6vmax`     | —          |
| `large`  | `10vmax`      | `100vh`    |
| `custom` | `6.6vmax`     | `N × 10vh` |

`small` and `medium` used to floor at `33vh` / `66vh`, which is dead space
whenever the content is shorter than that. Padding alone carries the rhythm.

---

## Design system

Measured at 320 / 375 / 480 / 600 / 700 / 767 / 768 / 900 / 1000 / 1100 /
1300 / 1440 / 1500 / 1700 / 1920 px, then reproduced.

### Type

Headings use a fluid curve rather than breakpoint steps:

```
font-size = v × 1rem + (v − 1) × (min(1.2vmax, 18px) − 16px)
```

| token | `v` | @375×812 | @1000×800 | @1440×900 | ≥1500    |
| ----- | --- | -------- | --------- | --------- | -------- |
| `h1`  | 4.0 | 45.23 px | 52.00 px  | 67.84 px  | 70.00 px |
| `h2`  | 2.8 | 33.54    | 37.60     | 47.10     | 48.40    |
| `h3`  | 2.2 | 28.44    | 31.60     | 39.66     | 40.60    |
| `h4`  | 1.6 | 21.85    | 23.20     | 26.37     | 26.80    |

The `18px` ceiling is where the 1500 px max content width clamps the curve.
Body copy is a flat `1rem / 1.8` at every width — it does **not** scale.

On top of that, three additions:

- `.display` — `clamp(2.6rem, 6.2vw, 6.6rem)` at `-0.03em`, its own curve so
  it stays usable on a phone. Large type needs less air between letters; the
  optical correction is what stops it reading as a scaled-up paragraph.
- `.meta` — IBM Plex Mono, 11 px, `0.14em`, uppercase, tabular figures. The
  drawing-sheet voice: index numbers, years, categories, captions, nav.
- `.numeral` — tabular heading figures for the statistics row.

### Grid

```
grid-template-columns:
  minmax(gutter, 1fr) repeat(N, minmax(0, cell)) minmax(gutter, 1fr)
```

|             | ≤767 px                       | ≥768 px                                  |
| ----------- | ----------------------------- | ---------------------------------------- |
| columns `N` | 8                             | 24                                       |
| site gutter | `6vw`                         | `4vw`                                    |
| gap         | `11px`                        | `11px`                                   |
| `cell`      | `(1500px − 11px × (N−1)) / N` | same                                     |
| row minimum | `24px` (flat)                 | `0.0215 × min(100vw − 2×gutter, 1500px)` |

Above 1700 px the gutter becomes `(100vw − 1500px) / 2`, capping content at
1500 px.

### Rhythm and colour

| section height | padding-block | min-height |
| -------------- | ------------- | ---------- |
| hero           | `3.4vmax`     | `100svh`   |
| small          | `3.3vmax`     | `33vh`     |
| medium         | `6.6vmax`     | `66vh`     |
| large          | `10vmax`      | `100vh`    |

The header is one knob. `--logo-scale` multiplies `--logo-size` into
`--logo-height`, and `--header-height` is padding plus that — so the rendered
mark and the offset every `offsetHeader` section reserves for it can never
drift apart. Resizing the logo is one number in `src/styles/tokens.css`.

| token        | value     | role                                |
| ------------ | --------- | ----------------------------------- |
| `paper`      | `#f6f4ef` | bone off-white, the default ground  |
| `stone`      | `#e7e4db` | tinted section, used for rhythm     |
| `ink`        | `#14151a` | near-black with a cool cast         |
| `navy`       | `#1b2a5c` | ultramarine, the dark sections      |
| `blue`       | `#2743a8` | accent on light — text **and** fill |
| `blue-light` | `#8fa6f0` | accent on dark — text **and** fill  |

| section theme | background | text  | accent     |
| ------------- | ---------- | ----- | ---------- |
| `white`       | paper      | ink   | blue       |
| `tint`        | stone      | ink   | blue       |
| `dark`        | navy       | paper | blue-light |
| `black`       | ink        | paper | blue-light |

Ultramarine needs only one accent tone per ground, unlike a warm accent:
`#2743a8` measures **7.78:1** on paper in _both_ directions, so the same value
works as 11px label text and as a button fill. `#8fa6f0` does the same job on
dark — 7.71:1 on ink, 5.80:1 on navy.

Rules and hairlines use `--rule`. A fixed film-grain layer sits over
everything at 3.5 % opacity in `multiply` — a few percent of noise is what
stops large flat areas reading as flat _screen_ rather than flat _paper_.

### Contrast is verified, not assumed

Every text/background pair is audited against the **rendered** page — walking
the DOM, compositing each ancestor background, and blending the `color-mix`
alpha in `--muted`. Current state: **0 failures** across `/en`, `/en/contact`
and `/ka/work/project-one` at WCAG AA (4.5:1 body, 3:1 large).

That audit caught a real bug: `--muted` at 58 % ink measured 4.1–4.3:1 on the
warm grounds — it had passed on pure white and quietly stopped passing when
the ground warmed up. It is 70 % now.

One trap worth knowing if you re-run such a check: Chrome serialises
`color-mix()` as `color(srgb 0.95 0.94 0.91 / 0.66)` with **0–1** channels,
not the `rgb()` 0–255 you get everywhere else. Parsing those as 8-bit gives
nonsense ratios.

---

## What the studio layer adds

**Theme-adaptive header.** Fixed and transparent rather than a white bar. It
samples the `data-theme` of whichever section sits behind it and flips between
ink and paper — so it stays legible over a full-bleed image and inverts again
on the way out. The section themes already exist as attributes, so this reads
the design system rather than duplicating it. It also re-samples on
`visibilitychange`, because `requestAnimationFrame` is paused in hidden
documents and a backgrounded tab otherwise returns with a stale reading.

**Asymmetric work index.** The template shipped a 2×2 table of equal cards.
Equal weight reads as a catalogue; a portfolio wants hierarchy. Each entry has
its own column span, aspect ratio and vertical offset, so the eye zig-zags
down the page. Index numbers and mono meta give it the feel of a drawing
register.

**Line-masked headlines.** `SplitText` renders every word inside its own
clipping box and staggers them by the line they actually landed on — grouped
at runtime from `offsetTop`, so the stagger follows the real wrap at any
width and re-measures on resize.

**Sectioned pages.** `(01) —— Work`, `(02) —— Practice`, and so on, set in
the left margin: a table of contents you can read while scrolling.

**Richer project pages.** A mono spec table, an editorial narrative column, a
two-up gallery with full-bleed rows, and a full-bleed next-project teaser that
keeps people moving through the work instead of bouncing to the footer.

### Motion, and why it can't strand content

Every reveal shares one hook, `useReveal`, because a failed trigger is not a
missing fade — `SplitText` masks its words, so a missed trigger means a
missing _headline_. It has five independent ways to fire:

1. Server output is unmasked, ordinary markup — no JS, no problem.
2. Masking is applied in a layout effect, before paint, so it never flashes.
3. IntersectionObserver, for the normal case.
4. A passive scroll listener, because a fast or programmatic scroll can carry
   an element from below the fold to above it without crossing an observer
   threshold — IntersectionObserver genuinely never fires for those.
5. A ResizeObserver, for arriving in view because the page changed around it,
   plus a slow `inView()` poll as a net. (A blind timeout would be wrong: on a
   long page it would reveal everything a few seconds in and kill the effect.)

The in-view-at-mount path pairs its `requestAnimationFrame` with a timer for
the same reason the header listens for `visibilitychange` — **rAF does not
fire while a document is hidden**, and a link opened in a background tab loads
exactly that way. Without the timer, such a page would sit with its headline
masked indefinitely.

`prefers-reduced-motion: reduce` disables all of it and skips the masking
entirely.

---

## Fonts

The reference sets headings in **Acumin Pro** (Adobe Fonts), which is not free
to redistribute. The stack leads with it anyway:

```css
--font-heading: 'acumin-pro', var(--font-archivo), 'Helvetica Neue', …;
```

Add your own Adobe Fonts kit and Acumin takes over with no other change. Until
then it falls back to **Archivo**, which measures within **0.6 %** of Acumin
Pro at display sizes (`"Montavia is an architecture firm"` — Acumin 830.9 px,
Archivo 826.3 px at 67.84 px).

Body copy is **Poppins Light**, exactly what the reference uses. Meta is
**IBM Plex Mono**.

One knob exists for the substitution:

```css
--heading-tracking: -0.006em; /* set to 0 if you license Acumin Pro */
```

Archivo runs ~1.7 % wide against Acumin on some strings — enough to change
where a headline breaks. This corrects it.

## Photography

`public/images/*.jpg` are the client's photographs. To change one, add the new
file, point `src/content/*.ts` at it and run `pnpm assets:blur`.

## Content

All copy and data live in `src/content/` as typed modules — `site.ts`,
`pages.ts`, `projects.ts`, `services.ts`, `team.ts`. Nothing is hard-coded into
components, so moving to a CMS means replacing those five files with fetchers of
the same shape.

Body copy is original writing at the reference's lengths, so the layout matches
without reproducing its prose. The exception is `services.ts`, which carries the
studio's own supplied copy — the Georgian is verbatim from the client and the
English is a translation of it.

`Service` is `{ slug, title, body, list }` with `list` always present and
sometimes empty. Keeping it required rather than
optional is what lets the dictionary test compare array lengths across locales,
which is how a bullet dropped from one language gets caught.

The services page reads that shape rather than hard-coding positions: entries
with a list render as services, the entry without one renders as the closing
statement, and the image break falls at the midpoint of the listed ones. Adding
or removing a service needs no layout change. `slug` is shared across locales —
it anchors the contents list at the top of the page, so it must not be
translated, exactly like the project slugs.

## Contact form

Progressively enhanced. Without JavaScript it is a plain
`<form action={serverAction}>` and the server validates. With JavaScript it
validates inline, blocks a bad submit before any network call, and shows
pending state.

### Validation

The **same Zod schema runs on both sides**. `contactSchema(t)` is a factory
taking the localised messages, so `useContactForm` can validate a single field
in the browser with `schema.shape[name].safeParse(value)` while the server
action validates the whole object. One source of truth, no drift.

Behaviour:

- **On blur** a field validates and shows its message. Nothing is shown before
  a field is touched, so the form never greets you with errors.
- **On input** the message clears as soon as the value becomes valid, rather
  than making you resubmit to find out.
- **On submit** every field is checked first. If any fails, the submit is
  cancelled, all messages appear, and focus moves to the first invalid field.
  Verified: **zero network calls** on a blocked submit.
- Invalid fields get `aria-invalid`, an `aria-describedby` pointing at their
  message, and a **red 1px border** — the same weight as a valid field, so
  nothing shifts or thickens. Messages are red, `0.85rem`, and terse
  ("Required", "At least 10 characters"): the label already names the field,
  so a full sentence per field just makes a wall of text when several fail at
  once. Colour is never the only signal — `aria-invalid` and the message carry
  it for anyone who cannot see the red.
- Each message sits in an `aria-live="polite"` slot with reserved height, so
  announcing an error does not shift the layout.

One alert colour does both jobs — the required asterisk and the invalid state
(`--alert`, `#c8102e`, 5.88:1 on white and 5.49:1 on the field fill).
Required fields are marked with a red asterisk
rather than the word "(required)". The asterisk is `aria-hidden` — the `required`
attribute already makes screen readers announce it, so repeating it in text
would double up. A lighter red is mapped for dark themes in case a form ever
lands on one.

The server remains the authority. Client validation is an enhancement and is
trivially bypassed; every submission is re-parsed server-side, and the
honeypot returns a fake success so bots learn nothing.

### Turning delivery on

Nothing is sent until one transport is configured. Copy `.env.example` to
`.env.local` and fill in **one** of:

```bash
# Option A - Resend (recommended). All three are required together.
RESEND_API_KEY=re_...
CONTACT_TO=hello@montavia.ge                 # comma-separated list is fine
CONTACT_FROM=Montavia <hello@montavia.ge>    # Resend-verified domain

# Option B - POST the submission as JSON anywhere
CONTACT_WEBHOOK_URL=https://hooks.zapier.com/...

# Option C - SMTP through the mailbox provider (tried before Resend when set)
SMTP_HOST=smtp.mailbox.ge
SMTP_PORT=465                                # SSL; 587 uses STARTTLS
SMTP_USER=info@montavia.ge
SMTP_PASS=...                                # the mailbox password
CONTACT_TO=info@montavia.ge
CONTACT_FROM=Montavia <info@montavia.ge>     # same address as SMTP_USER
```

Resend is called over its REST API with `fetch`, so there is no SDK
dependency. `reply_to` is set to the sender's address, so replying from the
inbox goes straight back to the enquirer.

**With neither configured, production returns an error rather than a false
success.** This matters: the earlier version logged to the console and still
told the visitor "Thank you - we'll be in touch", so a misconfigured deploy
would lose every enquiry silently and look fine doing it. Development still
logs and succeeds, so local work needs no credentials.

`deliver()` tries Resend, then the webhook, then throws. Adding a third
transport is one more function in `src/lib/contact/deliver.ts`.

### Not included

No rate limiting. The honeypot stops naive bots, but a determined script can
still POST the action repeatedly. On Vercel, add a WAF rule or put the action
behind Upstash Ratelimit - in-memory counters do not work across serverless
instances.

## Accessibility

Skip link; landmark regions; `aria-current` on the active nav item; the mobile
panel traps focus, closes on <kbd>Esc</kbd>, restores focus to its trigger and
locks background scroll — and the header inverts with it, so the wordmark and
close button never end up black-on-black. Visible focus rings throughout, and
meaningful `alt` on every image. Decorative duplicate links (an image linking
to the same place as its title) are `aria-hidden` and removed from the tab
order.

## SEO

Per-route metadata with a title template, canonical URLs, Open Graph,
`sitemap.xml`, `robots.txt`, an SVG monogram icon, and `ArchitecturalService`
JSON-LD. Set `NEXT_PUBLIC_SITE_URL` (see `.env.example`) so absolute URLs
resolve correctly.

---

## Attribution

This is an independent implementation. The **layout system** is a deliberate
reproduction of the Utica template's geometry; the visual design on top of it
is original work. The prose and Acumin Pro licence belong to Squarespace
and Adobe respectively and are not included — supply your own font licence,
and swap the fetched stock photography for the studio's own, before deploying
anything public.
