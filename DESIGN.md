# DESIGN.md · Felipe Sales

> If this file and the code disagree, the code wins until the person decides. Note the conflict under Open questions.
> Anything marked **(assumed)** is a proposal waiting for Felipe's yes. Everything else was chosen by him.

## Product

Personal site of Felipe Sales. Founder of Família Católica. Developer at Sua Música, 2022 to now (current job, not past). Publishes on Instagram and YouTube. Portuguese has no prefix; English is `/en`, Spanish `/es`. Read on Android, iOS (Safari) and desktop.

**Job of the home:** in the first viewport the visitor reads the name, sees the photo, reads **Fundador da Família Católica.**, reads that he works at Sua Música now, and finds the way to write. Nothing else competes with those five things.

**Other pages:**

| Page | What it is | What it is not |
|---|---|---|
| Experiência | A dated list: Sua Música, Rocketseat, Udemy, "Sendo programador" | Cards, logos, skill tags, metrics |
| Conteúdo | Short copy on what he publishes, plus links to Instagram and YouTube | A feed, a blog, an embedded player |
| Projetos | One paragraph and a link to GitHub | A case grid |
| Contato | The form | A sales block |

`PRODUCT.md` holds the facts the copy may use. No invented role, metric, testimonial or case.

## Audience and voice

Four groups, one voice: families who come from Família Católica, people in tech, people who are both, and the curious. First person, short sentences. Portuguese (Brazil) is the canonical text; English and Spanish translate it and add nothing. Dates are written `2022 — hoje`. Not a parish voice and not a startup pitch.

## Mood

Serious, calm, direct, premium.

Apple is the **quality bar** for space, type, motion and light/dark. It is not a look to copy: no SF Pro, no grouped inset lists, no blur chrome, no Apple marketing layout.

The page is a **document**: off-white paper, one column, one accent. It may read like a CV. It must not read like a *decorated* CV, which means:

- **Yes:** a dated list for experience, about text in paragraphs, plenty of air, hierarchy carried by weight and size.
- **No:** equal boxed sections, cards, skill tags, progress bars, icons as decoration, emoji.

**Never:** a saturated colour wall with an action stripe (the current code), a generic parish site, a course or YouTuber landing with big numbers and a sell CTA, a developer card portfolio, a blog, an iOS Settings clone.

"Beautiful, not too minimal" (23 Nov) is met by the photo, the type, real space and finished motion, not by extra blocks. Karri is the floor of emptiness. Gabriel and Fialho are the density.

## Brand

The name is the mark; no logo on the page. No Família Católica colours on this site.

### Colour (assumed; two options under review)

Dark is the default for both; light is one click away. Contrast is against that set's `--paper` (text on `--on-accent` against `--accent`; `--ink` on `--selection`). All pass AA.

| Token | Azul dark | Azul light | Use |
|---|---|---|---|
| `--paper` | `#0F1722` | `#F1F4F7` | Page ground |
| `--ink` | `#EEF2F6` 16.0 | `#111821` 16.2 | Text, headings |
| `--quiet` | `#9EABBA` 7.7 | `#55606C` 5.8 | Supporting lines, dates |
| `--rule` | `#1F2A37` | `#D9E0E7` | 1px dividers (decorative) |
| `--field` | `#5F6E80` 3.5 | `#7F8994` 3.2 | Input borders, switch outline |
| `--accent` | `#8EC5F0` 9.8 | `#1F5B8C` 6.5 | Second sentence, button, photo block, links, current section, focus |
| `--accent-hover` | `#B3D8F5` | `#164369` | Hover |
| `--on-accent` | `#0F1722` | `#F1F4F7` | Text on the accent |
| `--error` | `#F0A090` 8.7 | `#9E3B2C` 6.1 | Field errors |
| `--selection` | `#23405A` | `#CFE0EF` | `::selection` ground |

No gradients, no shadows, no tinted panels.

### Type (assumed)

One family: **Geist**, loaded with `next/font/google` (replaces Familjen Grotesk). No Geist Mono. Dates use `font-variant-numeric: tabular-nums`.

| Role | Size | Weight | Line height | Tracking |
|---|---|---|---|---|
| Name (home H1) | `clamp(2.5rem, 6vw + 1rem, 4rem)` | 600 | 1.05 | −0.02em |
| Page title (H1) | `clamp(2rem, 4vw + 1rem, 3rem)` | 600 | 1.1 | −0.015em |
| Section (H2) | 1.5rem | 600 | 1.25 | −0.01em |
| Lead | 1.375rem | 400 | 1.45 | 0 |
| Body | 1.125rem (18px) | 400 | 1.6 | 0 |
| Small (dates, footer, hints) | 0.9375rem (15px) | 400 | 1.5 | 0 |

Body text never goes below 18px. Fields are at least 16px, so iOS does not zoom in. Line length is at most `62ch`. Weight carries the hierarchy, and only 400 and 600 are used.

### Photo

One portrait of Felipe on the home (see Home: two versions for its treatment), no frame, no shadow. Width is `min(100%, 20rem)` on the phone and 18rem on the desktop. The file goes at `public/felipe.jpg`, and the home picks it up at build time; it is served through `next/image` with `sizes` and eager loading. Alt text: "Felipe Sales". Until the file exists, the home is one column with no placeholder box, no stock image and no avatar (an empty box pushed the name below the fold on the phone).

### Network links

Text, not icons (assumed): "Instagram", "YouTube", "GitHub", "LinkedIn". Families read words faster than glyphs, and text needs no icon set. The handle `@felipecastrosales` appears once, in the footer.

## Home: one page, version 1, two colour options

Felipe chose version 1 (27 Nov) and asked for his real photo, a bit more colour, and scrolling instead of clicking. The home is now one page: the hero, then **Experiência, Conteúdo, Contato** as chapters (`id` = `experience`, `content`, `contact`; Projetos was removed on 27 Nov, GitHub stays in the hero links). The header is sticky; its links go to `/#section`, smooth-scroll (not with reduced motion) and mark the section in view in `--accent`. The standalone pages (`/experience`, `/content`, `/contact`) still exist for direct links and search; they render the same section bodies (`components/sections.tsx`).

- **Hero:** "Fundador da Família Católica." in `--ink`, then "Desenvolvedor na Sua Música." in `--accent`, `clamp(2.375rem…4.25rem)`, 600. The name is in the header; the h1 is visually hidden. On desktop the hero fills the first viewport.
- **Photo:** in colour, 4:5, 20px corners, on a block of `--accent` that shows 14px past its lower-right corner. That block is the one loud use of colour. After the copy on the phone.
- **Button:** "Escrever para mim" goes to `#contact`; pill, `--accent` fill, `--on-accent` text.
- **Chapters:** the title sits in a sticky 16rem left column on wide screens and above the body on the phone, with a 1px rule on top.
- **Colour:** azul (chosen 28 Nov). The theme follows the device (`prefers-color-scheme`), light when the device says nothing (Felipe, 29 Nov).
- **Browser icon:** Felipe's portrait, round (`app/icon.png`, 192px) and square for iOS (`app/apple-icon.png`, 180px), cut from `public/felipe.jpg`.

Removed in review as template tells: the monospace eyebrow, the "felipe.jpg" caption, the "→" on buttons, the pill tag, the blurred chip and the card strip. Version 2 (name-led, light) is gone.

**Finish pass (27 Nov, "embelezar"):**
- **Headings:** Geist everywhere. Felipe chose sans serif on 27 Nov; the Newsreader option and its switch were removed.
- **Header:** a 32px round portrait with a 2px `--accent` ring before the name.
- **Experiência:** a timeline (a real sequence, newest first). Each entry hangs from a 1px rail by a 44px logo tile (12px corners); without a logo file it shows the place's initials; "Sendo programador" (since 2020) uses the portrait. Current roles (Família Católica, Sua Música) get an `--accent` border, ring and date. Each entry is what he was there, not a CV (Felipe, 28 Nov): date, place, role and one short line in the first person (chosen 29 Nov); contract type, location and bullet lists were removed (the full history stays in PRODUCT.md and LinkedIn). Logos (sent by Felipe, 160px PNG) live in `public/logos/<id>.png` with ids `familiacatolica`, `suamusica`, `solucao`, `rocketseat`, `udemy`; Sua Música is cropped to fill its tile, Udemy sits on white. Felipe chose logos over dots (27 Nov).
- **Conteúdo** (Instagram, YouTube, X @lfelipecsales): cards (chosen 29 Nov). One card per channel with an `--accent` icon disc, the name, the handle and an arrow; three across from 640px, short rows on the phone. Hover rings the card in `--accent` and nudges the arrow. Below, Técnico and Fora do código in two columns.
- **Motion:** the page's one orchestrated moment is the accent block sliding out from behind the photo (700ms, 350ms delay) after the statement rises. None with reduced motion.

No review switches remain (all decided 29 Nov). For a new open choice, ship both options behind a switch again, per Felipe's rule.

## Layout

- **Column:** header, pages and footer share one left edge, a `56rem` container (`.shell`). Text keeps its own measure inside it (`62ch` for prose, `42rem` for the experience list, `36rem` for the form). The home uses the full `56rem` to set the photo beside the name.
- **Gutter:** 1.25rem on the phone, 2rem from 640px up.
- **Breakpoints:** 640px (wider gutter, photo beside the name) and 1024px (larger space only). Nothing changes structure above 1024px.
- **Space scale (rem):** 0.25 · 0.5 · 0.75 · 1 · 1.5 · 2 · 3 · 4 · 6. Between sections 4 on the phone, 6 on the desktop. Header to first content 3 / 4.
- **Corners:** 0 everywhere except fields and the button, at 6px.
- **Home, first viewport:** on the phone the photo comes first, then the name, then the founder line, then the Sua Música line, then Escrever. From 640px the photo sits to the right of that text block, aligned to its top edge.

## Components

- **Header:** the name on the left links home; the nav, the language switch and the theme control on the right. On the phone the name, language and theme share the first line and the nav takes the second, with "Início" hidden because the name already links home; no hamburger. Not sticky, no blur, no background of its own.
- **Nav link:** `--ink`, no underline. The current page gets `aria-current="page"` and a 1px underline. Hover shows the underline.
- **Body link:** `--accent`, always underlined (1px, offset 0.18em). Hover changes it to `--accent-hover`.
- **Language switch:** a globe button with the current code (`PT`) opens a small list of the full names, linking to the same path; the current one is `--accent` with a dot and `aria-current`. A disclosure (not an ARIA menu): Escape, an outside click or tabbing away closes it. No flags. (Felipe asked for the globe dropdown, 27 Nov.)
- **Theme control:** one button that switches light and dark. Choosing the device's own theme clears the override, so the site follows the device again; choosing the other one is stored and an inline script in `<head>` applies it before paint, so there is no flash.
- **Focus:** a 2px `--accent` outline at 3px offset on every interactive element (`:focus-visible`). Never removed.
- **Experience row:** the date (`--quiet`, small, tabular) and then the place (`--ink`, 600) with the role (`--quiet`) under it. From 640px the date sits in a fixed 8rem left column. Rows are separated by a 1px `--rule`, with no boxes.
- **Field:** a label above (body size, `--ink`), the input with a 1px `--field` border, a `--paper` ground and 6px radius, at least 48px tall, with 0.75rem / 1rem padding. On focus the border becomes `--accent` and the focus ring shows. In error the border becomes `--error`, with the message under the field in `--error` (small size) linked by `aria-describedby`. The textarea is at least 8 rows. The character limit shows as `--quiet` small text and turns `--error` when over.
- **Action link (Escrever, Ver no GitHub):** a body link at weight 600. It reads as the next step without becoming a button.
- **Button (Enviar):** `--accent` fill, `--on-accent` text, weight 600, at least 48px tall, full width on the phone and auto from 640px. Hover uses `--accent-hover`. While sending, the label reads "Enviando…", the button is disabled and the width stays the same.
- **Form result:** after a successful send, the form is replaced by one paragraph at lead size (the existing "Mensagem enviada.") that receives focus. A failed send keeps the fields filled and shows one `--error` line above the button with `role="alert"`.
- **Footer:** the handle and the network links in small `--quiet` text, above a 1px `--rule`.

## Motion

The register is Apple's: short, eased, never decorative, never needed to read the page.

| What | Duration | Easing | Detail |
|---|---|---|---|
| Hover (colour, underline) | 150ms | `ease-out` | Colour only |
| Theme change | 250ms | `cubic-bezier(0.2, 0, 0, 1)` | `background-color` and `color` on `html` |
| Page entrance | 400ms, 60ms stagger, at most 4 items | `cubic-bezier(0.2, 0, 0, 1)` | Opacity 0→1 and `translateY(8px)`→0, first viewport only |
| Photo entrance | 500ms | same | Opacity only |

With `prefers-reduced-motion: reduce` there is no translate and no stagger, the theme changes instantly, and opacity fades are 0ms. No scroll-linked effects, no parallax, no animated cursor.

## Constraints

- Android, iOS Safari and desktop must all hold. The phone is the first reading, not a reduced desktop.
- WCAG AA in both themes (checked in the colour table above).
- No blog, no embedded players. Contact is a form.
- Everything is static except the form. No client JS beyond the theme control, the language switch state and the form.

## References

| Site | Take | Leave |
|---|---|---|
| [gabrielbuzzi.com](https://gabrielbuzzi.com/) | Companies in the opening, about in paragraphs, experience as a list, an off-white document with one accent, Geist | Revenue and download metrics, long skill tags, the emoji greeting, his green |
| [felipefialho.com](https://felipefialho.com/) | Visual distribution, the photo, responsiveness | Blog, post highlights, creator-blog chrome |
| [augustogalego.com](https://www.augustogalego.com/) | Visual presence, the photo, saying clearly what he does | Big stats, sell CTAs |
| [karrisaarinen.com](https://karrisaarinen.com/) | Quieter minimalism, the theme colour change | The principles list, writing by year; nothing emptier than this |
| [kelvinwang.info](https://kelvinwang.info/en/) | The language switch, light/dark | Headline treatment, app chrome, writing/lab, his motion |
| [seanvoisen.com](https://seanvoisen.com/) | Visual distribution, the writing | Writing/Thinking/Making as a blog |
| [leerob.com](https://leerob.com/) | Personal tone, opinions, how the site is organised | His look |

## Decisions log

- 2026-11-27: The home line is "Fundador da Família Católica." Current work at Sua Música stays on the home; the developer role is current. This supersedes the 23 Nov positioning ("programador que usa IA bem" as the first reading) and the blue wall/lacquer direction in `.impeccable/surfaces/home-brief.md` and `.impeccable/design.json`.
- 2026-11-27: Apple is a taste base, not a look. The page stays a document.
- 2026-11-27: Audience is families, tech, both and the curious, in one voice.
- 2026-11-27: Mood is serious, calm, direct, premium. Never a colour wall, never a generic parish site.
- 2026-11-27: Família Católica colours stay off this site.
- 2026-11-27: No blog. Photo on the home. Light and dark. Motion in an Apple register. May resemble a CV, but not a decorated one.
- 2026-11-27: Brian Lovin is out of the reference set.
- 2026-11-27: The tokens, type scale, layout, components and motion above were written as specifics (assumed).
- 2026-11-27: Flutter comes off the site. He is presented as a developer, not a Flutter developer, in copy, meta descriptions and the experience list.
- 2026-11-30: Performance pass: images are resized once to WebP by `scripts/images.mjs` (custom next/image loader, one-year cache via `public/_headers`) instead of by the Worker per request; the portrait no longer fades in (it is the largest paint), the colour block still slides out; favicon 96 px; IndexNow ping after each deploy. CSS is inlined, Geist loads only the latin subset without preload (the portrait gets the bandwidth), and next-intl stays on the server (client components get text and locale as props). Lighthouse mobile: 100 in all four categories on most runs.
- 2026-11-29: SEO pass, aimed at people looking for an app developer or founder to hire or partner with. Search titles say "desenvolvedor de apps e sites" (he also builds websites and desktop apps; "fundador de apps" was dropped as awkward and unsearched, the founder fact stays specific: Família Católica). Page headings unchanged; the contact intro names apps, sites, questions and partnerships; schema.org Person/Organization/ProfilePage data, per-language share images (`scripts/og-images.mjs`), manifest and `llms.txt` added.
- 2026-11-29: Final choices: azul, sans-serif headings, logos, Experiência with one short line, Conteúdo as cards. All review switches removed.
- 2026-11-27: Experience rebuilt from Felipe's LinkedIn: Família Católica added on top, Solução Sistemas added, Rocketseat and Udemy dates and duties corrected, details behind disclosures. Flutter stays out of titles and copy per his earlier request (Dart kept where it names the work). Logos: placeholders with initials until he sends files; a switch compares logos against plain dots.
- 2026-11-27: Asked to make it more beautiful: added a serif heading option (switch), the header portrait, the experience timeline, big links for channels and GitHub, and one motion moment (the colour block sliding out from behind the photo).
- 2026-11-27: Felipe chose version 1 and asked for his real (colour) photo, more colour and scrolling. The home became one page with sticky section navigation; the photo is in colour on an accent block; the second sentence and the button take the accent. Two colour options (azul, ocre) ship behind a switch, per his rule that open choices get a switch. Version 2 was removed.
- 2026-11-27: After seeing the first build, Felipe chose direction A (photo + strong statement) over a quiet document, liked mocks A1 and A2, and asked that any open choice ship with a switch between options. Both versions ship behind "Versão do site 1 | 2". The light paper moved from cream to a neutral grey that matches his portrait's backdrop; dark moved to graphite.
- 2026-11-27: Felipe asked to build it. The system shipped in code with the assumed values: Geist, the paper/navy palette, the light/dark control, the new home and the form states. "Programo e uso IA com critério" left the home and the meta descriptions; the home now leads with the founder line.

## Open questions

1. **Flutter in the experience details:** his LinkedIn titles say "Desenvolvedor Flutter", and the Sua Música entry could link the official Flutter showcase. Both are out per "tire Flutter do meu site". Keep it that way here too?
2. **Keep the standalone pages** (`/experience` …) for direct links, or redirect them to `/#section`?
3. **Approve Geist and the type scale?** (assumed)
4. **"Programo e uso IA com critério":** it is off the site for now. Bring it back as a supporting line (home or Experiência), or leave it out?
5. **Text network links instead of icons** (assumed): OK?
6. **Conteúdo:** short copy plus links (assumed), or links only?

The portrait arrived on 27 Nov (`public/felipe.jpg`, square, grey backdrop) and may be cropped.

**State of the code:** the code matches this brief (`app/globals.css`, `components/theme-toggle.tsx`, `lib/theme.ts`, the home and the form). `.impeccable/design.json` still describes the old blue wall and is stale until it is regenerated; `home-brief.md` is marked superseded.
