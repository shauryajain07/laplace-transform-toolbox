# MATH1851: The Laplace Transform Toolbox

Portable static copy of the interactive Laplace study reference. The home page is the mind map (`dist/index.html`); the typeset brief is at `dist/reference.html`.

## Build and preview

```sh
npm ci
npm run build
python3 -m http.server 8000 --directory dist
```

Then open `http://localhost:8000`.

## Static hosting

Build with `npm run build` and publish the `dist/` directory on any static web host. The project needs no server runtime, database, ChatGPT sign-in, or vendor-specific hosting configuration.

This repository deploys `dist/` to GitHub Pages when changes are pushed to `main`.
