# Amara's portfolio

The portfolio of Amarachukwu Onuoha, a full-stack software engineer in Nigeria. It takes its look from Outreachly's black quote posts (pure black, thin white Poppins, last words bold in lime) and plays like a video as you scroll, with Reachy hopping through it.

## How it works

1. **The video.** Seven full-screen scenes joined by a lime ring that opens like the lens in the Q: the opening, the one where the projects burst out from behind Reachy, then one scene each for Outreachly, Gideon, PlugPage, Opiniated and NVAS.
2. **The phone.** An isometric phone opens into five layers. Reachy works his way down them.
3. **Projects** as a spreadsheet, **About**, and an **end card** that starts a WhatsApp message with whatever the visitor picks.
4. **The footer**, where the whole Outreachly crew comes out. Reachy is the only mascot everywhere else.

Each project opens a case study in place and also has its own page (for example `/projects/gideon/`). There is a small Ask menu (`/` or Ctrl/Cmd+K).

## Edit it

1. Change the words in `content.js`: `projects` is the case studies and their search titles, `scenes` is the video, `draw` is each project's picture, `layers` is the phone, `faqs` is the short answers.
2. Run `node build.mjs`. It needs no packages.
3. Commit everything it changed.

`build.mjs` writes the full text into `index.html`, makes a page per project in `projects/`, and writes `sitemap.xml`, `robots.txt`, `llms.txt` and `404.html`. Don't edit those by hand, or the parts of `index.html` between `build:` comments.

- `app.js`: movement and interaction only.
- `index.html`: the About cards and contact details.
- `styles.css`: colours are the variables at the top. Lime is for the last words and the main button only.
- `assets/projects/*.png`: the 1200 x 630 link previews for each project. These are made by hand, so a new project needs one.
- `assets/crew/`: the characters, from the Outreachly brand book. Keep them flat and in their own colours. The `edge-` copies have a thin white outline and are only used in the footer.
- `vercel.json`: sends the old `vercel.app` address, and `amarachukwu.com.ng` once its DNS works, to `amarachukwu.name.ng`.

Captions work best at six words or fewer, with the last one to three in lime.

## The logo

"Amara" built like the Outreachly wordmark: a geometric capital with rounded ends, then Damion (SIL Open Font License) for the cursive, stored as outlines. `assets/logo.svg` is for light backgrounds, `assets/logo-light.svg` for dark ones, and the A alone is the icon.

## Good to know

- Built with GSAP 3.13.0 and ScrollTrigger from jsDelivr. No build step. The font is Poppins (SIL Open Font License, `assets/fonts/OFL.txt`), served from this repository.
- With reduced motion on, or if scripts can't load, the scenes stack down the page as still pictures with the same content.
- `assets/social-card.png` is the link preview, 1200 x 630.

## Run locally

```bash
python3 -m http.server 8080
```

Open `http://localhost:8080`.
