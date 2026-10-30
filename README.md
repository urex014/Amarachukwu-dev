# Amara's portfolio

A personal portfolio for Amarachukwu Onuoha, a full-stack software engineer in Nigeria. The site combines a clean editorial page with an interactive iPhone interface.

## Features

- Interactive home screen with Notes, About, Stack, Links, Contact, Now, and Projects apps.
- Six project case studies: Outreachly, Gideon, NationOS, PlugPage, Opiniated, and NVAS.
- Project filters and expanded project dialogs.
- Responsive layouts, keyboard navigation, and reduced-motion support.
- Plain HTML, CSS, and JavaScript with no build step or external dependencies.

## Run locally

From this directory, start a static server:

```bash
python3 -m http.server 8080
```

Open `http://localhost:8080`.

## Edit the content

- `index.html`: page sections, project visuals, metadata, and primary links.
- `app.js`: project content, phone apps, dialogs, filters, and clocks.
- `styles.css`: layout, visual styles, phone frame, and responsive rules.
- `assets/`: favicon and social preview artwork.

Project artwork is illustrative and is not a collection of production screenshots. Social links are included only where the exact destination was provided.

## Hosting

Upload this directory to any static host. The site uses root-relative asset URLs and should be served at the root of its domain. Before publishing at a new URL, update `og:url` and `og:image` in `index.html` to match that deployment.

The hosted ChatGPT Site and this repository are separate deployments. Pushing here does not automatically update the ChatGPT Site.

