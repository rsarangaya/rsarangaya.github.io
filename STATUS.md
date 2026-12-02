# Status

Last updated: 2026-12-02

Personal portfolio for Romeo Sarangaya, hosted on GitHub Pages at https://rsarangaya.github.io.
Plain HTML, CSS and JavaScript. There is no build step and nothing to install.

## Deploying

- GitHub Pages serves the **`master`** branch. Pushing to `master` updates the live site within a minute or two.
- Work is done on a separate branch first, then pushed to `master` once approved.
- To preview locally, run `python3 -m http.server 8000` in this folder and open http://localhost:8000.
  The page effects need a local server; opening the files directly (`file://`) skips some of them.

## Files

| File | What it is |
|------|------------|
| `index.html` | Home page: intro section, stats strip, "What I do", featured projects, contact box |
| `projects.html` | Project cards with All / Games / Tools & Apps filters and the AI disclaimer |
| `resume.html` | Resume PDF viewer with Download and Open in new tab buttons |
| `styles.css` | Shared styles for all pages (dark theme, cards, badges, effects) |
| `main.js` | Scroll reveals, hero entrance, stat count-up, card tilt, magnetic buttons, ripples, scroll bar, project filters, footer year |
| `fx.js` | Page effects: intro explosion, slice transition, fire transition, sounds |
| `RomeoDP.jpg` | Profile photo |
| `RomeoSarangayaResume.pdf` | Resume |

Each page also has a small inline script in `<head>` that hides the page until the intro or arrival effect is ready, so there is no flash of content.

## Page effects (`fx.js`)

| Effect | When it plays | Length |
|--------|---------------|--------|
| Explosion intro (charge, white hit-stop, colour-split shockwaves, light rays, drifting embers) | First page load in a browser session, except Projects and Resume | ~2.5 s |
| Anime slice (3 slashes with spark sprays and jolts, negative-flash hit-stop, pieces hop then fall) | Every visit to Projects: link clicks, refresh, back/forward, direct visits | ~2.5 s |
| Fire burn (ignition flash and jolt, burns from the click point and bottom corners, rising embers) | Every visit to Resume, same triggers as above | ~2 s |

- On a link click, the current page is cut or burned away to reveal the target page loading behind it. On a direct visit, a "Projects" or "Resume" title card is used instead.
- Sounds are generated in code with the Web Audio API (no audio files).
- Skipped for visitors whose system is set to reduce motion (on Windows: Animation effects off).
- Ctrl/Cmd/middle-click and links that open in a new tab behave normally.
- Tested in headless Chromium (desktop and phone sizes). Not yet tested on Safari or Firefox.

## Everyday motion (`main.js` + `styles.css`)
- Scroll reveals rise, un-tilt and un-blur with a springy overshoot, staggered within each batch. They wait for the intro explosion so they play once the page is visible.
- Home hero slides in line by line after the explosion; the photo spins in. Stats count up from zero, then pop.
- Cards tilt toward the pointer with a spotlight glow (mouse only). Buttons lean toward the pointer, shine on hover, and ripple on click.
- Project filter changes pop the remaining cards in. A gradient scroll-progress bar sits at the top. Soft glow orbs drift behind the page.
- All of it is off when the system asks for reduced motion. Continuous animations use opacity, transform or translate only; they pause inside the transition snapshots.

### Known limitations
- Browsers block sound until the visitor has clicked something on the site, so the first explosion is usually silent.
- Pressing Back to a page held in the browser's memory replays the effect after a brief flash of the page.

## Projects page

19 projects. Badges: **Playable** (runs now), **In progress** (still being worked on), **Live** (tools/apps on the web), **Windows** / **Android app** (platform).

| Card title | Repo | Category | Badges | Links / notes |
|------------|------|----------|--------|---------------|
| Gladiator Sim | `gladiator-sim-test` | Game | Playable | Play, GitHub |
| Beyond The Wall | `openworldtest` | Game | Playable, In progress | Play, GitHub; needs WebGPU |
| Moba Test | `ManeuverTest` | Game | Playable, In progress | Play, GitHub; needs WebGPU; multiplayer |
| Water Test | `watertest` | Game | Playable, In progress | Play calm (`/watertest/`), Play rawr (`/watertest/rawr/`), GitHub; needs WebGPU |
| Air Test | `airtest` | Game | Playable, In progress | Play, GitHub |
| Tetris War | `TetrisWar` | Game | Playable | Play, GitHub; unofficial fan project note |
| Super Rhytym WOWZAH 30000 | `rhytymtest` | Game | Playable, In progress | Play, GitHub; library credits listed |
| HoneyHan | `HoneyHan` | Game | Playable, In progress | Play, GitHub; NSFW warning; multiplayer |
| Hack and Slash Test | `MultiTest` | Game | Playable, In progress | Play, GitHub |
| Avatar Test | `AvatarTest` | Game | Playable, In progress | GitHub only (Godot, Windows) |
| Wake My Stop | `wake-my-stop` (private) | Tool/App | Android app | No links (private repo, shared as APK) |
| Snip | `screenshot-tool` | Tool/App | Windows | Download .exe, GitHub |
| CYOA.C | `CYOA.C` | Tool/App | Live | Try, GitHub |
| Mattopoly | `Mattopoly` | Game | Playable | Play, GitHub |
| Roguelike Zombie Game | `Zombietest` | Game | Playable | Play, GitHub |
| Muay Thai Fight Game | `MuayThaiTest` | Game | Playable, In progress | Play, GitHub |
| Custom Notes App | `Custom-Notes-App` | Tool/App | Live | Try, GitHub |
| Kick Rocks: The Game | `Kick-Rocks-THE-GAME` | Game | Playable | Play, GitHub |
| Bootleg Space Invaders | `SpaceInvadersBootleg` | Game | Playable | Play, GitHub |

Repos not on the site: `ChessTest`, `ComboTest`, `CakeLayerThing`, `Black-Hawk-Down` (private), `calculator`.

### Home page numbers (update by hand)
The stats strip in `index.html` is typed in by hand: **19+** side projects, **16** playable in browser, **3** platforms.
When adding or removing a project, update these too.

## Adding a project

1. Copy an existing `<article class="card project-card">` block in `projects.html`.
2. Set `data-category` to `game` or `tool` (this drives the filters and their counts).
3. Change the emoji, banner colour (`b-violet`, `b-blue`, `b-teal`, `b-rose`, `b-amber`, `b-green`, `b-slate`, `b-pink`), title, subtitle, description, tags, badges and links.
4. For WebGPU games, keep the "Needs desktop Chrome or Edge (WebGPU)" note.
5. Update the numbers on the home page.
