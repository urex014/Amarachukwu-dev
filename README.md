# Amara's portfolio

A personal portfolio for Amarachukwu Onuoha, a full-stack software engineer in Nigeria. A WebGL scene sits behind the whole page: a holographic robot greets you, dissolves into particles as you scroll, and the particles rebuild themselves as a 3D model for each project.

## Features

**WebGL (custom GLSL on top of three.js)**
- Gideon, the robot: an imported, animated glTF drawn with a custom shader as white ceramic with a soft grey rim and contact shadow, like a product shot. He materialises on arrival, waves, and his head follows your cursor or finger (smoothed and limited, with idle glances when you stop). Tap or click him to say hi.
- Noise dissolve: scrolling out of the hero burns the hologram away with a glowing edge while a particle copy of the same pose takes its place. It reassembles at Contact.
- GPU particle morphing: 26,000 particles (12,000 on phones) sampled from the surface of each imported model, with surface normals for rim and key lighting. One `uProgress` uniform, tweened by GSAP, drives every morph. Simplex noise and a mid-morph burst make particles swirl between shapes.
- Cursor force field: particles are pushed away from the pointer, in the particles' own 3D space.
- The logo is imported from `assets/logo-mark.svg` with SVGLoader, extruded, and its O becomes a real 3D orbit.
- Post-processing: a slight colour split on fast scrolls.

**GSAP**
- ScrollSmoother for smooth scrolling, with ScrollTrigger driving the 3D scene (dissolve, reassemble, section shapes).
- SplitText: words rise inside masked lines on headings and case titles, and the About statement lights up word by word as you scroll.
- DrawSVG: the logo draws itself in the loader.
- Flip: project filters animate between layouts, under an iOS-style segmented control whose thumb springs to the chosen segment.
- quickTo: custom cursor and an elastic magnetic GitHub button.
- A marquee whose speed and direction follow your scrolling.

**Apple design language** (Human Interface Guidelines as the reference, light theme only)
- The system font: SF Pro on Apple devices, Inter Tight elsewhere. Sentence-case labels, semibold eyebrows, tight tracking on large type.
- A compact, centred glass navigation capsule with a sliding highlight on the current section; it tightens while you scroll down and relaxes when you scroll up, and content fades softly under it.
- Translucent "glass" materials for the segmented control, cards, the command menu and the mobile menu. Hairline edges, a top highlight, and a solid fallback when Reduce Transparency is on.
- Case studies open as an iOS-style sheet with a grabber and a round close button. The command menu is styled after Spotlight.
- 44px touch targets, an iPadOS-style pointer, spring easing, and no decorative effects such as film grain or text scrambles.

**Everything else**
- A command menu (`/` or Ctrl/Cmd+K) to jump around or ask simple questions. Hidden extras: type `gideon` or `lagos`.
- A glass menu on phones, with Work, About, Contact and GitHub.
- Full-screen case studies with deep links (for example `/#gideon`).
- Keyboard navigation, focus styles, reduced-motion and reduced-transparency support, and a static logo fallback when WebGL is unavailable. Text colours meet WCAG AA contrast, and the page stays readable with JavaScript turned off.

**Performance and sharing**
- Phones download only the robot at first; the project models load once Work comes into view (never in Save-Data mode).
- A PNG social preview (`assets/social-card.png`) for WhatsApp, LinkedIn and X, an iPhone home-screen icon, and Person structured data for search engines.

## The logo

An A with an orbiting O, for Amarachukwu Onuoha. The orbit passes behind the A at the top and in front of it at the bottom.

- `assets/logo-mark.svg`: for light backgrounds (graphite A, grey orbit).
- `assets/logo-mark-light.svg`: for dark backgrounds such as the social card (white A, light grey orbit).
- `assets/favicon.svg`, `assets/apple-touch-icon.png`, and the social preview as `assets/social-card.svg` (source) and `assets/social-card.png` (what gets shared).

Palette: Monochrome Magic. Graphite `#333333` and White `#FFFFFF`, with greys mixed from graphite: `#666666` for small highlighted text and `#8A8A8A` for large highlighted words and the logo's orbit. Every text colour meets WCAG AA contrast on white.

## 3D models and credits

Each project has a model that fits it. The files in `assets/models/` were reduced to geometry only (no textures, materials or UVs), since the site draws them as particles.

| Project | File | Model | Author | License |
| --- | --- | --- | --- | --- |
| Hero, Gideon | `robot.glb` | RobotExpressive | Tomás Laulhé (Quaternius), modified by Don McCurdy | CC0 1.0 |
| Outreachly | `lantern.glb` | Lantern | Microsoft (glTF Sample Assets) | CC0 1.0 |
| NationOS | `watch.glb` | Chronograph Watch | Eric Chadwick, Darmstadt Graphics Group (glTF Sample Assets) | CC BY 4.0 |
| PlugPage | `flower.glb` | Flower | Kenney, modified by Don McCurdy | CC0 1.0 |
| Opiniated | `camera.glb` | Antique Camera | Maximillan Kamps, UX3D (glTF Sample Assets) | CC0 1.0 |
| NVAS | `helmet.glb` | Sci-Fi Helmet | Michael Pavlovich (glTF Sample Assets) | CC0 1.0 |

The Chronograph Watch is used under CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). Its textures, which carry the Khronos and DGG logos, were removed. The Antique Camera's UX3D logo was also only in a texture and is not included.

## Run locally

The site uses ES modules, so serve it over HTTP rather than opening the file directly:

```bash
python3 -m http.server 8080
```

Open `http://localhost:8080`.

## Edit the content

- `index.html`: page sections, metadata, the logo symbol and the script tags.
- `app.js`: project content (including which model each project uses), the command menu answers, case studies and all GSAP choreography.
- `scene.js`: the WebGL scene: models, shaders, particles, post-processing and scroll links.
- `styles.css`: layout, the light theme and responsive rules.
- `assets/`: logo, favicon, social preview and models.

To swap a project's model, add `<name>.glb` to `assets/models/`, add `<name>` to `MODELS` in `scene.js` (with a size and an optional rotation), and set `model: '<name>'` on the project in `app.js`.

## Dependencies

All loaded from jsDelivr, so there is no build step: three.js 0.170.0, GSAP 3.13.0 (ScrollTrigger, ScrollSmoother, SplitText, DrawSVG, Flip, CustomEase), and Inter Tight (Fontsource) as the fallback font where SF Pro isn't available.

## Hosting

Upload this directory to any static host. Asset URLs are relative, so it also works from a subfolder. Before publishing at a new URL, update `og:url` and `og:image` in `index.html`.

The hosted ChatGPT Site and this repository are separate deployments. Pushing here does not automatically update the ChatGPT Site.
