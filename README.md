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

## Design credit
The design direction applies [Unslop by Damir Sokolovsky](https://github.com/heydamir/unslop), CC BY 4.0.

## Creator & Founder

**Putti Shiva Mallaya — Founder of EZflexz.**

EZflexz is the founder's public-facing technology and creative brand. EZflexz Studios represents its creative and production work. SHIVA TECHNOLOGIES GROUP (STG) is the broader corporate identity and organizational umbrella. This project remains documented according to its own product identity and scope.
