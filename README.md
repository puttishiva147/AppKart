# AppKart

AppKart is an independent software library for projects by Shiva Putti. It is a static catalogue: every listed application keeps its own source repository, product identity, platform and release process.

## Site structure

- `index.html` — responsive project library, live search, combined category/platform/build filters and sorting.
- `apps.json` — curated project records. Capabilities and limitations are limited to the linked project documentation.
- `app.html?app=<slug>` — shared, direct-load project detail page for each catalogue entry.
- `*.svg`, `*.webp` — original project artwork copied from verified source repositories where available. Missing or corrupt marks are not replaced with invented official logos.
- `sitemap.xml` — homepage and project detail URLs.
- No application backend, authentication service, database or JavaScript package build is required.

## Release and download policy

- A repository link is not an APK download.
- A GitHub Actions workflow page is build history, not a direct APK download.
- Temporary workflow artifacts are labelled as ZIP archives containing debug APKs. They may require GitHub access and expire; they are not signed production releases.
- A public signed release APK is shown only when a real GitHub Release asset is verified.
- Source archives are never labelled as installable applications.
- Private repositories remain access-controlled.
- Entries without a verified origin or description are explicitly marked. AppKart does not invent project metadata, capabilities, logos or download links.

## Deployment

The static site is deployed on the existing Vercel project at https://appkart-bay.vercel.app/. A push to `main` triggers the connected deployment. No npm build step is required.

GitHub Pages workflow: `.github/workflows/pages.yml`. If GitHub Pages is used, enable **Settings → Pages → Build and deployment → Source → GitHub Actions**.

## Project separation

This repository contains only the AppKart catalogue website. It does not build or modify the listed applications. EZflexz is intentionally excluded.

## Creator and project identity

AppKart is an independent project catalogue curated by **Putti Shiva Mallaya**, also known professionally as **Shiva Putti** and **Shiva Mallaya**.

- Official portfolio: https://shiva-personal-portfolio.vercel.app/
- Complete project directory: https://the-index-public.vercel.app/
- AppKart website: https://appkart-bay.vercel.app/

The names **Putti Shiva**, **Shiva Putti Mallaya**, and **P. Shiva Mallaya** are additional name forms associated with the same creator. These references identify one person; they do not represent separate authors or organisations.

AppKart lists independent software projects and links to their respective sources. Listing a project does not imply that every project is owned by this repository or shares the same release process.
