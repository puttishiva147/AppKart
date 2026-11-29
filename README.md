# AppKart

AppKart is a static application catalogue for independent software projects. It keeps each project's original source, platform, documented capabilities, compatibility notes and download status separate.

## Architecture

- `index.html`: responsive catalogue, client-side search, combined filters and sorting.
- `apps.json`: the catalogue data source. Project claims are limited to linked project documentation.
- `app.html?app=<slug>`: application detail route shared by each catalogue entry.
- `*.svg`, `*.webp`: original project artwork copied from verified repository assets where available.
- No application backend, authentication service, database or JavaScript package build is required. This is a static site.

## Download policy

- A GitHub repository link is not an APK download.
- A GitHub Actions workflow page is not a direct APK download.
- Workflow artifacts are labelled as ZIP archives containing debug APKs and are not represented as signed production releases.
- Public GitHub Releases are checked separately. No public signed release APK assets were verified in the current audit.
- Source archives are never labelled as installable applications.
- Private repositories may require GitHub access; their links are not public downloads.
- Unverified catalogue entries do not receive invented descriptions, logos or download links.

## Catalogue verification

The data file records the source repository, visibility, platform, version information only where documented, compatibility notes, known limitations, workflow history and artifact expiry where verified. If a value is unknown, AppKart says so instead of inferring it.

## GitHub Pages

The workflow in `.github/workflows/pages.yml` deploys the static site from the repository root whenever a commit is pushed to `main`.

Enable **Settings → Pages → Build and deployment → Source → GitHub Actions** if GitHub Pages is not already configured.

Expected website URL: https://puttishiva147.github.io/AppKart/

## Deployment

The production site is deployed on the existing Vercel project at https://appkart-bay.vercel.app/. A push to `main` triggers the connected deployment. There is no npm production build command; the static HTML and JSON are served directly.

## Project separation

This repository contains only the AppKart catalogue website. It does not contain, modify or build the listed applications. Each project keeps its own source repository and release process. EZflexz is intentionally excluded.
