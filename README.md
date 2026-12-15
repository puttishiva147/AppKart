# AppKart

<p align="center">
  <a href="https://shiva-technologies-group.vercel.app/"><img src="https://img.shields.io/badge/Explore%20STG-Official%20Website-C9A96E?style=for-the-badge&labelColor=111111" alt="Explore Shiva Technologies Group" /></a>
</p>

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
  <img src="assets/stg-wordmark.svg" alt="Shiva Technologies Group (STG) official wordmark" width="240" />
  <p><strong>Developed &amp; Maintained by Shiva Technologies Group (STG)</strong></p>
  <p>This project is part of the STG product portfolio. Its product identity, technical scope, licence, and third-party attributions remain as documented above.</p>
</div>


## Repository standards
[Contributing guidelines](CONTRIBUTING.md) · [Security policy](SECURITY.md)
