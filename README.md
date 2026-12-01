# Grant Mickle — Resume Website

An interactive resume and portfolio, hosted on GitHub Pages. Plain HTML, CSS, and JavaScript: no build step, no dependencies.

## Project layout

```
index.html        Page structure, plus the inline controller graphic from the logo
css/styles.css    All styling. Color tokens at the top come from assets/logo.svg
js/content.js     ALL resume content (jobs, skills, projects, links). Edit this to update the site
js/main.js        Renders content.js and handles interactivity
assets/           Logo (SVG and PNG)
.nojekyll         Tells GitHub Pages to serve the files as-is, without Jekyll
```

## Updating content

Edit `js/content.js` only. Notes:

- **Skill tags must match exactly.** A `skills` entry on a workstream or project has to use the same spelling as a skill in `skillGroups`, or the skill filter won't find it.
- **Colors** (`yellow`, `green`, `pink`, `cyan`, `teal`) are the logo's button colors. Use the same color as the item's main skill group.
- **Modrinth download counts** load live from the Modrinth API. The `fallbackDownloads` numbers only show if that request fails, so update them occasionally but don't worry about them.

## Previewing locally

From this folder:

```bash
python3 -m http.server 8080
```

Then open http://localhost:8080.

## Features

- Light and dark themes (follows the system setting, remembers a manual choice)
- Controller hero: the buttons on the logo link to each section and preview it on the screen
- Skill filter: pick a skill to highlight and expand the work that used it
- Expandable experience details with an Expand all button
- Live Modrinth download counts
- Email assembled in the browser so the plain address never appears in the source

## Hosting

GitHub Pages serves this repo from the `main` branch root (Settings → Pages → Deploy from a branch → `main` / `/ (root)`).

**Custom domain (optional, can be added any time):** add the domain under Settings → Pages → Custom domain, then create a `CNAME` DNS record at your registrar pointing to `grantmickle21.github.io`. GitHub adds a `CNAME` file to the repo automatically. No site code changes are needed.
