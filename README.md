# My Tasks

A small, fast to-do app built with React and Vite. Tasks are saved in your
browser with `localStorage`, so there is no backend and no account needed.

## Features

- Add, edit (double-click a task), complete, and delete tasks
- Filter by **All**, **Active**, and **Done**, with live counts
- Clear all completed tasks in one click
- Tasks persist across reloads via `localStorage`
- Responsive layout with light/dark theme support
- Keyboard friendly: `Enter` to add or save, `Esc` to cancel an edit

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

## Project structure

```
index.html
vite.config.js
src/
  main.jsx              app entry
  App.jsx               state and layout
  App.css               component styles
  index.css             design tokens and base styles
  components/           TodoForm, TodoList, TodoItem, FilterBar
  hooks/                useLocalStorage
```

## Notes

- Data lives in the browser only. Clearing site data removes the tasks.
- To change the storage key, edit `STORAGE_KEY` in `src/App.jsx`.
