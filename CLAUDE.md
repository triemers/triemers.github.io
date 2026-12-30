# triemers.github.io — Claude context

Portfolio site for Tori Riemersma, lead product designer. Visual language: Josef Müller-Brockmann Swiss/International Typographic Style — strict grid, Helvetica, geometric borders as structure, no decoration.

## File map

```
index.html                 # Home page
404.html                   # Must stay in the root for GitHub Pages to use it
pages/
  about.html
  askchron.html, chronicle-header.html, chronicle-design-system.html,
  lostcanyonimports.html   # Case studies
  chronicle-redesign.html  # Combined Chronicle case study. Links to the design system and header pages, which have no home card
  pay-ready.html           # Password-gated shell
  pay-ready.enc.json       # Encrypted content, generated: don't edit
components/                # One custom element per file, no build step
  case-studies-data.js     # The list of case studies: edit titles, order, thumbnails here
  case-list.js             # <case-list>: home cards (layout="card") and More Work
  case-nav.js              # <case-nav>: Contents list, built from .case-section[id] titles
  case-image.js            # <case-image>: captioned image + lightbox
  before-after.js          # <before-after>: Before / After switch
  lead-video.js            # <lead-video>: one pause/play button on lead videos
  case-gate.js             # <case-gate>: password form and decryption
  site-nav.js, site-header.js, site-footer.js
styles/
  styles.css               # Tokens, base elements, shared pieces, header/footer
  index.css, about.css, casestudies.css, case-gate.css   # Layout unique to each page type
scripts/scripts.js         # Video autoplay, scroll-in, back to top
tools/encrypt-case.mjs     # Encrypts private case studies
favicon.svg/.ico, apple-touch-icon.png, images/link-preview.png
```

## Design system

- All tokens live in `:root` in `styles/styles.css`, with comments. Use them instead of raw colors, font sizes or spacing.
- Spacing goes from `--spaceTight` (8px) to `--spaceSection` (60px): small gaps join related items, large gaps start a new topic.
- Shared classes: `.grid-row` / `.grid-main` (4-column page row), `.divider`, `.arrow` (inside `.arrow-end` so it never wraps alone), `.button`.
- Headings are bold and sentence case everywhere: 60px page titles, 32px `h2`, 24px `h3` and More Work titles. Two exceptions on the home page: `h2`s (card titles, Education, Experience) are regular weight, and the role line is lowercase italic.
- Dividers are 1px and as wide as the content: under the header, between sections, above the footer. The home intro and cards have none between them.
- Links inside text are underlined.
- In case studies, `.case-contents` children have no margins of their own. The FLOW rules in `casestudies.css` set every gap, so never add `<br>` for spacing. A bold label above a list gets `class="case-body case-label"`.

## Images and video

- Use WebP at up to 1600px wide (2000px if it needs to be read in the lightbox); cards are 960x720. Always set `width` and `height` to the real file size.
- Videos: H.264 mp4, no audio, `+faststart`, 960px wide for cards and 1600px for leads. Use `data-autoplay preload="none"` and a poster made from the first frame. Wrap lead videos in `<lead-video>`.

## Password-protected case studies

This repo is public, so private case studies are only committed encrypted. Edit `private/<name>.html` (gitignored), then run `node tools/encrypt-case.mjs <name>` to regenerate `pages/<name>.enc.json`. The password is `CASE_PASSWORD` in `.env` (gitignored). `<case-gate>` decrypts in the browser. Put images in `private/` and reference them as `src="./name.png"` so they are encrypted too; never put them in `images/`.

## Git

Remote: origin (GitHub Pages, public). `main` is the live site.
