# Postmark

A small, neutral, privacy-first digital postcard studio for every season, celebration, and everyday note. **No accounts, no database, no backend**—everything lives inside the shareable URL.

**Live demo:** https://withsaida.github.io/postmark/

## Features

- **Inclusive & reusable:** Shipped with *Season's Greetings*, *New Year*, *Christmas*, *Eid*, and *Everyday Note* presets—easy to extend for any celebration or community.
- **One link, two doors:**
  - Open the plain URL to **compose** your postcard with live 3D flip preview.
  - Open a shared `#card=...` link to go straight to the **sealed wax-stamp envelope reveal** with your chosen backdrop effect (no editor shown!).
- **Full-screen ambient backdrop:** Gentle winter snow, warm gold sparkles, soft floating motes, or still & minimal (respects `prefers-reduced-motion`).
- **5 illustrated themes & 5 vintage stamps:** Pure inline SVG art with paper-grain texture and circular postmark date.
- **Optional music-box chime:** Gentle Web Audio API chord (muted until toggled on, zero audio files).
- **Private URL-hash encoding:** Emoji-safe UTF-8 JSON compressed in-browser with native `CompressionStream('deflate-raw')` (with plain base64url fallback). Messages never touch a server.
- **Client-side downloads & printing:**
  - Both sides in one crisp PNG keepsake sheet
  - Front only (PNG)
  - Back only (PNG)
  - Clean Print / Save as PDF layout

## Adding a new celebration

Open [`js/themes.js`](js/themes.js) and add a new entry to `OCCASIONS` (and optionally a new card theme in `THEMES` or stamp in `STAMPS`). No build step required.

## Run locally

Because the app uses ES modules, serve the folder with any static server:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Tech stack

Zero-build vanilla **HTML**, **CSS**, and **modular ES JavaScript**—deployed automatically to **GitHub Pages** via GitHub Actions.

## License

MIT
