# My Tasks — by DHEE

A small, fast to-do app built with React and Vite. It installs like a real app,
works offline, and keeps each person's tasks on their own device — no accounts,
no server.

**Live app:** <https://dheexae.github.io/todo-app/>

## Features

- Add, edit (double-click a task), complete, and delete tasks
- Filter by **All**, **Active**, and **Done**, with live counts
- Clear all completed tasks in one click
- Tasks persist across reloads via `localStorage`
- **Installable PWA** — "Install app" button on desktop/Android, "Add to Home Screen" on iOS
- **Works offline** after the first visit (service worker)
- Share button that uses the native share sheet or copies the link
- Responsive layout with light/dark theme support
- Keyboard friendly: `Enter` to add or save, `Esc` to cancel an edit
- Translucent **DHEE** creator watermark

## Getting started

Requires [Node.js](https://nodejs.org/) 18 or newer.

```bash
npm install
npm run dev
```

Vite prints a local URL (usually <http://localhost:5173>) — open it in your browser.

## Build

```bash
npm run build     # production build into dist/
npm run preview   # serve the build locally to sanity-check it
```

## Deploy to GitHub Pages

The live site is published from the `gh-pages` branch:
<https://dheexae.github.io/todo-app/>

To publish an update, run:

```bash
npm run deploy
```

That rebuilds the app and pushes `dist/` to `gh-pages`. GitHub Pages picks up
the new commit automatically (usually within a minute).

> One-time setup: in the repo, **Settings → Pages → Build and deployment**
> must use **Deploy from a branch** with branch `gh-pages` and folder `/ (root)`.

## How friends use it

1. Open <https://dheexae.github.io/todo-app/> on a phone or computer.
2. Tap **Install** (or the browser menu → *Add to Home Screen*).
3. It opens fullscreen with an icon, and their tasks are stored on their device.

Because everything is local, each friend has their own private list and nothing
is uploaded anywhere.

## Project structure

```
index.html
vite.config.js
public/
  manifest.json         PWA manifest
  sw.js                 offline service worker
  favicon.svg
  icons/                generated app icons (see scripts/make-icons.mjs)
scripts/
  make-icons.mjs        draws the PNG icon set with no dependencies
src/
  main.jsx              app entry + service worker registration
  App.jsx               state and layout
  App.css               component styles + watermark
  index.css             design tokens and base styles
  components/           TodoForm, TodoList, TodoItem, FilterBar,
                        InstallPrompt, ShareButton, Watermark
  hooks/                useLocalStorage
```

## Notes

- Data lives in the browser only. Clearing site data removes the tasks.
- To change the storage key, edit `STORAGE_KEY` in `src/App.jsx`.
- To regenerate icons after changing colours, run `node scripts/make-icons.mjs`.
