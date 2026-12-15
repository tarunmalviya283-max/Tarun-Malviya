# Tarun Malviya - Portfolio  (Vercel / GitHub Pages ready)

Static site, no build step. **Everything you normally change is in 2 small files + the images folder. You never need to touch `index.html`.**

| I want to change...                                                       | Edit this                                  |
|---------------------------------------------------------------------------|--------------------------------------------|
| Hero text, name, links, email, phone, CV file name                        | `data/site.js`                             |
| Skills (add / remove / reorder, text, tags)                               | `data/site.js` -> `skills`                 |
| Flying cards (how many, which picture, which project opens)               | `data/site.js` -> `flying`                 |
| Which projects show in Work, and their order                              | `data/site.js` -> `work.order`             |
| About, numbers, experience, footer                                        | `data/site.js`                             |
| A project's text, Behance / prototype links, number of images, videos     | `data/projects.js`                         |
| Any picture                                                               | replace the file in `images/` (same name)  |

After a change: Commit (GitHub) -> Vercel redeploys by itself (about a minute) -> hard refresh `Ctrl+Shift+R`.

## Folder map
```
index.html              page skeleton (do not edit)
data/site.js            <- EDIT: text, skills, flying cards, work order, links
data/projects.js        <- EDIT: case studies
images/thumbnails/      ALL THUMBNAILS IN ONE PLACE
   work-cards/          Work section cards (12), name = project-slug.webp
   flying-cards/        flying cards (18), name = NUMBER-project-SHAPE.webp
   _size-templates/     blank templates with the exact sizes (open in Figma / Photoshop)
images/<project-slug>/  pictures shown INSIDE a case study (what opens on click)
videos/                 case-study videos (mp4)
Tarun-Malviya-CV.pdf            your CV (dummy for now) - replace with your real CV, same name
css/  js/               design and code (only touch for design changes)
```

## 1. Flying cards - pictures in `images/thumbnails/flying-cards/`
The 18 flying cards are the files `01-...` to `18-...` in that folder. To change one: replace that file with your picture (same name, same size).
Sizes by shape: landscape **1600x988** | wide **1600x919** | classic **1600x1193** | portrait **1193x1600** | square **1600x1600** | reel **900x1600**.
Which file / which project opens is set in `data/site.js` -> `flying` (one line = one card; delete a line = fewer cards, copy a line = more cards):
```js
{ image: "images/thumbnails/flying-cards/01-voltway-landscape.webp", shape: "landscape", project: "voltway" },
```
- `image`: the file. `""` = coloured placeholder. Shortcuts: `"cover"` (that project's Work-card thumbnail) or `"screen:3"` (4th picture of its case study).
- `project`: slug of a case study (opens inside the site), a full `https://...` link (new tab), or `""` (not clickable).
- `video`: optional mp4, the card becomes a reel.
If your new picture is `.jpg` / `.png`, either export it as `.webp` with the same name or change the file name in that line.

## 2. Work section - every card is the same size
All Work cards are the same size: **4:5 portrait, 1200 x 1500 px**. Make every thumbnail that size (template: `images/thumbnails/_size-templates/`).
The text sits on a blur over the bottom 45 percent, so keep the important part in the top 55 percent.
- Which cards show + order: `work.order` in `data/site.js`.
- Thumbnail: the file `images/thumbnails/work-cards/<project-slug>.webp` (set by `thumb` in `data/projects.js`). Replace the file, or point `thumb` to a new one. `""` = coloured placeholder card.
- Card text: `k` (small label), `t` (title), `d` (line). Want the CARD to say something different from the case study? add `cardLabel`, `cardTitle`, `card`.
- `tone`: `"dark"` = white text, `"light"` = black text (depends on how dark the picture is at the bottom).
- `focus`: which part of the picture stays visible, e.g. `"80% 50%"`.

## 3. Case study (opens on click) - `data/projects.js`
Each project has text (`sections`, `quote`, `stats`, `blocks`), small details (`client`, `role`, `tools`, `year`) and:
- `behance` -> "View on Behance" button (put THIS project's Behance link)
- `proto`   -> "Open prototype" button. `""` shows "link coming soon". Delete the `proto` line = no prototype button (graphic projects).
- `imgs`    -> pictures and videos on the right, **as many as you want**, in this order:
```js
["images/axle/01.webp", 2000, 1334, "full", "i"],     // full width image
["images/axle/02.webp", 1000, 1000, "g2",   "i"],     // two in a row
["images/axle/03.webp", 1000, 1000, "g2",   "i"],
["videos/axle-demo.mp4", 1920, 1080, "full", "v"]     // video (muted, loops)
```
width / height = real pixel size of the file. Layout: `full` / `g2` / `g3`.

Add a project: copy a block, give it a new slug, add the slug to `work.order` (and to `flying` if you want a flying card).
Remove a project: delete its slug from `work.order` (card hidden); delete the block too to remove it completely.

> File names: lowercase, no spaces (GitHub and Vercel are case sensitive).

## Publish
**Vercel (free):** vercel.com -> Add New -> Project -> import the GitHub repo -> Framework "Other", no build command, output = root -> Deploy.
**GitHub Pages:** Settings -> Pages -> Deploy from a branch -> `main` / root.

## Run locally
Do not double-click `index.html`. In this folder run `python -m http.server 8000` and open http://localhost:8000 (or VS Code Live Server).

## Optional files (site works without them)
`fonts/Autography.woff2` (signature font), `music.mp3` (background music; the button appears only if the file exists).
The browser console may show 404 for these - normal.
