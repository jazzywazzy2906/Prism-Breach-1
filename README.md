# PrismBreach — Installable Web App (PWA)

Interactive 3D showcase of **PrismBreach**, a student-built walk-in laser security maze with a piezoelectric energy-harvesting floor. It's packaged as a Progressive Web App, so it installs to the home screen on iPhone, iPad and Android and opens full screen like a native app. It also works offline after the first visit.

## Install it

The app has to be served over HTTPS. GitHub Pages does this for you (see **Hosting** below).

**iPhone / iPad (Safari)**
1. Open the site in **Safari**.
2. Tap the **Share** button.
3. Tap **Add to Home Screen**, then **Add**.

**Android (Chrome, Edge, Samsung Internet)**
1. Open the site.
2. Tap **Install** on the banner, or open the browser menu (⋮) and tap **Install app** / **Add to Home screen**.

**Desktop Chrome / Edge:** click the install icon in the address bar.

## Hosting on GitHub Pages

1. Go to **Settings → Pages**.
2. Under **Build and deployment**, set **Source** to *Deploy from a branch*, choose **main** and **/ (root)**, then click **Save**.
3. After a minute the site is live at `https://<username>.github.io/<repo-name>/`.

All paths are relative, so it works from any repo name or custom domain.

## What's in the repo

| File | Purpose |
|---|---|
| `index.html` | The full site (React + Three.js, bundled into one file) with PWA and iOS meta tags added |
| `manifest.webmanifest` | App name, colors, icons and standalone display mode |
| `sw.js` | Service worker: caches the app and fonts for offline use |
| `pwa.js` | Registers the service worker; shows an **Install** button on Android and an *Add to Home Screen* hint on iOS |
| `icons/` | App icons: 192, 512, maskable 512, Apple touch icon (180) and favicon |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are |

## Updating the app

After you change any file, bump `VERSION` in `sw.js` (for example `prismbreach-v2`) so installed copies pick up the new version.

## Run locally

```bash
python3 -m http.server 8080
# open http://localhost:8080
```
