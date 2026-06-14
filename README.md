# Toki Pona Flashcards

Clean GitHub Pages release.

## Files
Upload all of these files to the root of your GitHub repository:

- `index.html`
- `styles.css`
- `cards.js`
- `app.js`
- `manifest.json`
- `sw.js`
- `icon.svg`

## GitHub Pages setup
1. Go to your repository.
2. Open **Settings → Pages**.
3. Source: **Deploy from branch**.
4. Branch: **main**.
5. Folder: **/(root)**.
6. Save.

Your site will publish at:

`https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/`

## Features
- Horizontal card deck
- Compact fixed header
- Sort A–Z, Z–A, part of speech
- Shuffle
- Star in bottom-left toggles known/learning
- Known cards get a green tint and gold star
- Hide known
- Reset known with no confirmation prompt
- Front words stay on one line and shrink to fit
- Cards reset to word-only side when moving to another card
- Offline-capable PWA service worker
