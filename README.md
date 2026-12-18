# Amara's portfolio

A personal portfolio for Amarachukwu Onuoha, a full-stack software engineer in Nigeria. The site combines a clean editorial page with an interactive iPhone interface.

## Features

- Kinetic hero: each letter of the name gets heavier as the cursor gets close (variable Fraunces), with an idle "breathing" wave on touch screens.
- The site follows the sun in Lagos: light by day, dark by night, with a manual toggle that is remembered.
- A live Lagos clock and status line that changes with the time of day.
- A project index with a floating preview card that trails the cursor, and full-screen case studies with deep links (for example `/#gideon`).
- A scroll-lit About statement, a stack marquee, a magnetic contact button and a custom cursor.
- A command menu (`/` or Ctrl/Cmd+K) that jumps around the site and answers simple questions about Amara.
- Hidden extras: try typing `gideon` or `lagos` anywhere on the page.
- Keyboard navigation, focus styles and full reduced-motion support.
- Plain HTML, CSS and JavaScript with no build step. Fonts load from jsDelivr (Fontsource).

## Run locally

From this directory, start a static server:

```bash
python3 -m http.server 8080
```

Open `http://localhost:8080`.

## Edit the content

- `index.html`: page sections, project visuals, metadata, and primary links.
- `app.js`: project content, the command menu answers, case studies, filters, clocks and motion.
- `styles.css`: layout, day and night themes, motion and responsive rules.
- `assets/`: favicon and social preview artwork.

Project artwork is illustrative and is not a collection of production screenshots. Social links are included only where the exact destination was provided.

## Hosting

Upload this directory to any static host. The site uses relative asset URLs, so it also works from a subfolder. Before publishing at a new URL, update `og:url` and `og:image` in `index.html` to match that deployment.

The hosted ChatGPT Site and this repository are separate deployments. Pushing here does not automatically update the ChatGPT Site.

