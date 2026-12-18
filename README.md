# Amara's portfolio

A personal portfolio for Amarachukwu Onuoha, a full-stack software engineer in Nigeria. A WebGL scene sits behind the whole page: a holographic robot greets you, dissolves into particles as you scroll, and the particles rebuild themselves as a 3D model for each project.

## Features

**WebGL (custom GLSL on top of three.js)**
- Holographic robot: an imported, animated glTF drawn with a custom shader (fresnel rim, scanlines, a sweep band, flicker). It waves when you arrive and when you reach Contact, and its head follows your cursor.
- Noise dissolve: scrolling out of the hero burns the hologram away with a glowing edge while a particle copy of the same pose takes its place. It reassembles at Contact.
- GPU particle morphing: 26,000 particles (12,000 on phones) sampled from the surface of each imported model, with surface normals for rim and key lighting. One `uProgress` uniform, tweened by GSAP, drives every morph. Simplex noise and a mid-morph burst make particles swirl between shapes.
- Cursor force field: particles are pushed away from the pointer, in the particles' own 3D space.
- The logo is imported from `assets/logo-mark.svg` with SVGLoader, extruded, and its O becomes a real 3D orbit.
- Post-processing: bloom (night), chromatic aberration that grows with scroll speed, vignette and film grain.

**GSAP**
- ScrollSmoother for smooth scrolling, with ScrollTrigger driving the 3D scene (dissolve, reassemble, section shapes).
- SplitText: masked line and character reveals on headings and case titles, and a scrubbed word-by-word light-up on the About statement.
- DrawSVG: the logo draws itself in the loader.
- ScrambleText: hero labels, the live Lagos status line, nav hovers and the model tag.
- Flip: project filters animate between layouts.
- quickTo: custom cursor and an elastic magnetic GitHub button.
- A marquee whose speed, direction and skew follow scroll velocity.
- A circular theme wipe from the toggle. The site also follows the sun in Lagos: light by day, dark by night.

**Everything else**
- A command menu (`/` or Ctrl/Cmd+K) to jump around or ask simple questions. Hidden extras: type `gideon` or `lagos`.
- Full-screen case studies with deep links (for example `/#gideon`).
- Keyboard navigation, focus styles, reduced-motion support and a static logo fallback when WebGL is unavailable.

## The logo

An A with an orbiting O, for Amarachukwu Onuoha. The orbit passes behind the A at the top and in front of it at the bottom.

- `assets/logo-mark.svg`: for light backgrounds (Dark Knight and Laguna).
- `assets/logo-mark-light.svg`: for dark backgrounds (Dr. White and Cold Blue).
- `assets/favicon.svg` and `assets/social-card.svg`.

Palette: Dr. White `#F9FAFB`, Cold Blue `#7DE2DF`, Laguna `#35ACBE`, Dark Knight `#1A1D2E`.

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
- `styles.css`: layout, day and night themes, and responsive rules.
- `assets/`: logo, favicon, social preview and models.

To swap a project's model, add `<name>.glb` to `assets/models/`, add `<name>` to `MODELS` in `scene.js` (with a size and an optional rotation), and set `model: '<name>'` on the project in `app.js`.

## Dependencies

All loaded from jsDelivr, so there is no build step: three.js 0.170.0, GSAP 3.13.0 (ScrollTrigger, ScrollSmoother, SplitText, ScrambleText, DrawSVG, Flip, CustomEase), and the fonts Sora, Inter Tight and JetBrains Mono (Fontsource).

## Hosting

Upload this directory to any static host. Asset URLs are relative, so it also works from a subfolder. Before publishing at a new URL, update `og:url` and `og:image` in `index.html`.

The hosted ChatGPT Site and this repository are separate deployments. Pushing here does not automatically update the ChatGPT Site.
