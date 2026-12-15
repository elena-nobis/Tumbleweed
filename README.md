# Tumbleweed

*Less hustle, man. More you.*

Tumbleweed is a slow-living phone app. Each day you check in: share a **mellow** (a small good, slow moment) or record a private **bummer** that rolls away as soon as you name it. A tumbleweed rolls by, or catches fire and burns down to ash. Your days collect in a month-by-month calendar, and you can read other people's mellows by category.

This repository is the working web version of the Figma prototype. It's a static site: plain HTML, CSS and JavaScript, with no build step.

## Design files

- **Figma (flows, foundations, library, screens):** https://www.figma.com/design/z3VRr9uoIUE95T41yEH9Kb/Thumbleweed
- **Presentation (Figma Slides):** https://www.figma.com/deck/JxNfXbgRHJsHmEEzrjCyBh
- **Live app:** https://elena-nobis.github.io/Tumbleweed/

## Publish it on GitHub Pages

1. Create a new repository on GitHub (for example `tumbleweed`).
2. Click **Add file → Upload files**, drag in **all the files in this folder** (including `.nojekyll`) and commit.
3. Go to **Settings → Pages**, set **Source: Deploy from a branch**, pick the **main** branch and **/ (root)**, then save.
4. After a minute the site is live at `https://<your-username>.github.io/tumbleweed/`.

Open that link on a phone held upright. To install it like an app:
- **Android (Chrome):** menu ⋮ → *Install app*.
- **iPhone (Safari):** Share → *Add to Home Screen*.

## Run it on your computer

From this folder, start any static server, for example:

```
python -m http.server 8000
```

Then open http://localhost:8000. Opening `index.html` straight from the disk also works, but the offline mode only turns on over http(s).

## What's inside

| File | What it does |
|---|---|
| `index.html` | All screens and styles |
| `app.js` | Navigation, calendar, posting, feed, report menu, tumbleweed animations |
| `keyboard.js` | iOS-style on-screen keyboard in the app palette (letters, numbers, symbols, shift and caps lock, held delete, double-space full stop) |
| `data.js` | Prompts, categories, the feed stories and the sample history |
| `manifest.webmanifest`, `sw.js`, `icon-*.png` | Installable app and offline support |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are |

## Good to know

- Everything is saved on the device that's using the app (localStorage). Nothing is sent anywhere. To start over, clear the site's data in the browser settings.
- Bummers are never stored: the microphone records while you talk and the audio is thrown away. Only the title is kept.
- The calendar starts with a sample history ending the day before you first open the app, so today is free for your first post.
- The on-screen keyboard replaces the phone's keyboard. On a computer you can also type with the real keyboard.
- The layout fills any phone held upright. If you turn the phone sideways, the app asks you to turn it back.
