# Homebrew Den

Install [IconWolf](https://mrdemonwolf.github.io/homebrew-den/formulae/iconwolf/) or [WolfWave](https://mrdemonwolf.github.io/homebrew-den/casks/wolfwave/) on macOS with the MrDemonWolf [Homebrew](https://brew.sh/) tap.

## Features

- **IconWolf** generates app icons for Expo and React Native projects. The formula requires an Apple Silicon Mac. Homebrew installs Node.js as a dependency.
- **WolfWave** shares what you’re playing in Apple Music with Twitch, Discord and stream overlays. The app requires macOS Tahoe or later.

## Getting Started

Add the tap once in Terminal.

```sh
brew tap mrdemonwolf/den
```

For IconWolf, run the following from your project directory. Replace `app-icon.png` with your square PNG. IconWolf writes the icons to `assets/images/`.

```sh
brew install iconwolf
iconwolf app-icon.png
```

For WolfWave, install the app and open it from Applications.

```sh
brew install --cask wolfwave
```

## Usage

To update one package, run the line for the tool you installed.

```sh
brew upgrade iconwolf
brew upgrade --cask wolfwave
```

Browse the [package catalog](https://mrdemonwolf.github.io/homebrew-den/) for release history and setup notes.

### Formulae

| Formula | Version | Stability | Description |
| ------- | ------- | --------- | ----------- |
| `iconwolf` | 0.4.0 | Alpha | Cross-platform app icon generator for Expo/React Native projects |

### Casks

| Cask | Description |
| ---- | ----------- |
| `wolfwave` | Menu bar app bridging Apple Music with Twitch, Discord, and stream overlays |

## Tech Stack

Homebrew reads the Ruby formulae and casks. Astro and Tailwind CSS build the catalog from those same files. Vitest and jsdom check the generated pages.

## Development

Use Node.js 22.23.4 or later and npm for the site. You can build and test it without installing either package.

```sh
npm ci
npm test
OFFLINE=1 npm run build
node scripts/verify-site.mjs _site
npm run preview
```

For live editing, run `npm run dev` and open the local URL under `/homebrew-den/`. Offline builds omit release history. To check it, run `STRICT_RELEASES=1 npm run build` with network access.

### Add or update a package

1. Use the existing file in `Formula/` for a CLI or `Casks/` for a macOS app as a template. Match the filename to the Homebrew token.
2. Download the release archive or DMG. Run `shasum -a 256` on that file and record the digest, release URL, version and platform requirements in the Ruby file.
3. Update the matching table above. Run `npm test` and `node scripts/verify-checksums.mjs`. The checksum check downloads each release asset.
4. Open a pull request with the upstream release link and any installation checks you ran. CI validates the tap on macOS before deploying the site from `main`.

## Project Structure

- [Formula](Formula/) and [Casks](Casks/) contain the Homebrew packages.
- [src](src/) builds the catalog and package pages.
- [scripts](scripts/) checks release versions, downloads and site output.
- [tests](tests/) covers package metadata, README tables and generated HTML.

See the [roadmap](ROADMAP.md) for small contributions.

## License

[![GitHub license](https://img.shields.io/github/license/MrDemonWolf/homebrew-den.svg?style=for-the-badge&logo=github)](LICENSE)

The [MIT license](LICENSE) covers this repository. Each distributed tool has its own license terms.

## Contact

[Report a tap issue](https://github.com/MrDemonWolf/homebrew-den/issues) or [join my Discord server](https://mrdwolf.net/discord).

---

Made with love by [MrDemonWolf, Inc.](https://www.mrdemonwolf.com)
