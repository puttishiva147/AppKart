# AppKart

AppKart is an application discovery and distribution catalogue for software published by **SHIVA TECHNOLOGIES GROUP (STG)**. It is not a corporate homepage.

Live: https://appkart-bay.vercel.app/

## Architecture
- Static HTML, CSS and vanilla JavaScript
- Central catalogue: `apps.json`
- Homepage: `index.html`
- Shared detail route: `app.html?app=<slug>`
- Original logo assets are retained in the repository
- Vercel deploys from `main`

## Catalogue and download links
Edit product records only in `apps.json`. Homepage, category filters, search, cards and detail pages all read the same registry.

Each record includes a `downloadConfig` object. To enable a public download, set a validated public HTTPS URL and `status: "ready"`. Do not publish private Drive URLs or temporary workflow artifact ZIPs as direct APK links. Web apps use their verified `website` destination.

## Platform-wide advertising
- `ad-system.js` injects a shared top and bottom promotional placement on every HTML page (`index.html`, `app.html`, `privacy.html`, and `terms.html`).
- `ads.json` is the single campaign registry. Add each new promotional video or link as a new object in its `campaigns` array; the shared system makes every campaign eligible for both placements across all pages.
- Campaign fields: `brand`, `title`, `kicker`, `description`, `video` (optional direct, publicly playable video URL), `url` (official destination), and `cta`.
- Videos are user-initiated with controls; they do not autoplay. Both placements rotate through the registry on page load.
- Any `previewVideo` URL in `apps.json` is also discovered and made eligible automatically, without editing individual HTML pages.
- Use direct, publicly accessible video URLs that support browser playback. A Drive sharing page is not a direct video stream.

## Product identity
- YUKRI is the current name for VEXORA.
- PUNCHX is the unified AssistX + Punchoo product; those names are aliases, not separate listings.
- Freedom Glass includes the My Glass alias.
- Unbound Launcher includes the Unbound alias.
- NexroTV includes the Nexro TV alias.
- VEIL Web/Admin and ChatGPT Skin Overlay are excluded.

## Local preview
Serve the repository root with a static HTTP server. The catalogue is fetched from `apps.json`, so do not open the HTML file directly using a `file://` URL.

## Publisher
SHIVA TECHNOLOGIES GROUP (STG) · Founder: Putti Shiva Mallaya

---

<div align="center">
  <a href="https://shiva-technologies-group.vercel.app/"><img src="assets/stg-wordmark.svg" alt="Shiva Technologies Group" width="140" /></a>
  <p><sub>Developed by Shiva Technologies Group (STG)</sub></p>
</div>


## Repository standards
[Contributing guidelines](CONTRIBUTING.md) · [Security policy](SECURITY.md)

## Credits

- **Platform:** AppKart — application catalogue and distribution platform
- **Founder and platform creator:** Putti Shiva Mallaya
- **Corporate attribution:** SHIVA TECHNOLOGIES GROUP (STG)
- **Official corporate website:** https://shiva-technologies-group.vercel.app/

AppKart is a distribution platform and catalogue; it is not presented as a separate STG product.
