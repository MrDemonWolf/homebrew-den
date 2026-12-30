# Homebrew Den

This repo owns the `mrdemonwolf/den` tap and its static catalog. Upstream projects publish the release assets.

## Before editing

- Check `git status --short --branch`, the remote and any closer instructions. Preserve unrelated work.
- Use npm and the checked-in lockfile. Astro requires Node.js 22.23.4 or later.
- Keep review notes and generated output out of commits. Keep shared instructions here and setup steps in [README.md](README.md).

## Package changes

- Edit `Formula/<token>.rb` for a CLI archive or `Casks/<token>.rb` for a DMG. Check the upstream release, platform requirements and SHA-256 of the actual download.
- Update the README tables with the package. Run `node scripts/verify-checksums.mjs` for downloads and `node scripts/check-release-freshness.mjs` for latest release tags.
- Keep descriptions concrete. Say what the package does, which Macs it runs on and what command to run. Limit upgrade examples to the chosen package.

## Site changes

- Use `src/lib/catalog.mjs` for Ruby metadata, `stability.mjs` for labels and `releases.mjs` for GitHub history. Both package routes share `DetailPage.astro`.
- Preserve the `/homebrew-den/` base path and server-rendered package information. Search, theme and copy controls enhance the static HTML.
- Use escaped Astro expressions for metadata and `serializeJson` for embedded data. Keep both `safeUrl` implementations in sync and retain the URL and hostile metadata tests.
- Add a focused regression test for behavior changes. Avoid new dependencies for work the platform already handles.

## Verification and delivery

- Run `npm ci` for a fresh checkout, then `npm test`. Tests build a temporary offline site.
- Run `STRICT_RELEASES=1 npm run build` and `node scripts/verify-site.mjs _site`. Use `OFFLINE=1` for local work without GitHub and report that history was skipped.
- Pin actions by full SHA with a version comment. Deploy only the verified Pages artifact after the site and macOS jobs pass on main.
- Report local, Homebrew, CI and deployed checks separately. Get explicit approval before publishing, releasing or destructive cleanup.
