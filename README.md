# Component Viewer

A live JSX/TSX renderer for AI-generated artifacts. Open any `.jsx` / `.tsx` file and render the React component **live in your browser**, with no `npm install`, no dev server, no account. It runs entirely client-side, works offline, and installs as a PWA.

Made especially for **previewing React artifacts you downloaded from Claude and other AI tools**, where you just want to *see* the component without wiring up a whole project.

![Component Viewer](icons/og-image.png)

---

## Run it

There is no build step and nothing to install. The whole app is a single static `index.html` with React, ReactDOM, and Babel vendored in `vendor/`.

**Serve the folder with any static server**, then open it in a browser:

```bash
# Python (ships on macOS/Linux)
python3 -m http.server 8000
# then open http://localhost:8000

# or Node
npx serve .

# or any other static server (php -S, caddy, live-server, ...)
```

Opening `index.html` directly via `file://` also works, **except** the service worker (offline caching) needs `http://`. For normal use, serve over http.

That's the entire setup. Drag a `.jsx` / `.tsx` onto the drop zone, or click to pick a file, and the component renders full-page.

### Try it immediately

Drop `examples/welcome.jsx` onto the page to see a live render without hunting for a file first.

---

## When is this actually useful?

Reach for it any time standing up a full React toolchain to look at one component is more effort than the component is worth:

| Situation | Why this beats a real project |
|---|---|
| **Previewing AI / Claude artifacts** | You downloaded a `.jsx` and just want to view it. No scaffolding, no `package.json`. |
| **Sanity-checking a single component** | Confirm the layout renders before spinning up Vite / CRA. |
| **Sharing a build-free demo** | Send a teammate a `.jsx`; they open it here, with nothing to install on their end. |
| **Teaching & code review** | Show a snippet rendering live in a class, review, or design critique. |
| **Offline / locked-down machines** | No Node, no internet, a restricted work laptop. Install once, it still runs. |
| **Reading unfamiliar JSX** | See a component's output before reading every line. |

**Not the right tool when:** you need real dependencies to run (data fetching, charting libs, routing), a full multi-file app, or production styling from an external CSS/Tailwind build. This is a *viewer*, not a dev environment.

---

## How it works

1. **Pick a file.** Choose or drag a `.jsx` / `.tsx`. It's read into memory, never uploaded.
2. **Compile in-browser.** Babel (vendored locally) transforms JSX + TypeScript to plain JS.
3. **Mount & render.** The exported component takes over the page with its own inline styles.

`react` and `react-dom` are the real libraries. Any *other* import (icon packs, animation libs, etc.) resolves to a neutral visual placeholder so the layout still renders instead of crashing. Logic-heavy libraries won't be pixel-exact.

Everything is vendored in `vendor/`, so there is **no CDN dependency** and it works from `file://` or fully offline.

---

## Project layout

```
index.html              landing page + app (inline CSS + JS, no build)
sw.js                   service worker (offline cache; bump CACHE when assets change)
manifest.webmanifest    PWA metadata
vendor/                 react, react-dom, babel (vendored)
examples/welcome.jsx    sample component to drop in
icons/                  favicon, PWA icons, social image
design.md               design system / styling reference
```

See [design.md](design.md) for the color palette, tokens, and component styling.

---

## PWA / install

- Desktop Chrome/Edge: an **Install app** button appears (or use the address-bar install icon).
- iOS Safari: **Share → Add to Home Screen**.
- Once installed it launches standalone and works with no connection.

> After changing any cached asset (icons, `index.html`, `vendor/`), bump `CACHE` in `sw.js` or installed clients keep serving the stale copy.

---

## Privacy

Your code never leaves your browser tab. There's no server, no analytics on your files, no account.

## License

MIT. See [LICENSE](LICENSE).
