<h1 align="left">Simple Snake Game</h1>

<p align="left">
  The classic Snake game as a lightweight, offline, Manifest&nbsp;V3 Chrome extension -
  always one click away.
</p>

<p align="left">
  <a href="https://github.com/doctorlai/snakegame/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/doctorlai/snakegame/actions/workflows/ci.yml/badge.svg"></a>
  <a href="LICENSE"><img alt="License: MIT" src="https://img.shields.io/github/license/doctorlai/snakegame?color=yellow"></a>
  <a href="https://nodejs.org"><img alt="Node.js 22.13+ or 24+" src="https://img.shields.io/badge/node-22.13%2B%20%7C%2024%2B-brightgreen?logo=node.js&logoColor=white"></a>
  <a href="snake/manifest.json"><img alt="Manifest V3" src="https://img.shields.io/badge/Manifest-V3-blue"></a>
  <a href="package.json"><img alt="Code style: Prettier" src="https://img.shields.io/badge/code%20style-prettier-ff69b4?logo=prettier&logoColor=white"></a>
  <a href="CONTRIBUTING.md"><img alt="PRs Welcome" src="https://img.shields.io/badge/PRs-welcome-brightgreen.svg"></a>
</p>

<details>
<summary>Repository activity and languages</summary>

<p align="left">
  <a href="https://github.com/doctorlai/snakegame/stargazers"><img alt="GitHub stars" src="https://raw.githubusercontent.com/DoctorLai/SnakeGame/badges/.github/badges/stars.svg"></a>
  <a href="https://github.com/doctorlai/snakegame/network/members"><img alt="GitHub forks" src="https://raw.githubusercontent.com/DoctorLai/SnakeGame/badges/.github/badges/forks.svg"></a>
  <a href="https://github.com/doctorlai/snakegame/watchers"><img alt="GitHub watchers" src="https://raw.githubusercontent.com/DoctorLai/SnakeGame/badges/.github/badges/watchers.svg"></a>
</p>

<p align="left">
  <img alt="GitHub last commit" src="https://raw.githubusercontent.com/DoctorLai/SnakeGame/badges/.github/badges/last-commit.svg">
  <img alt="GitHub commit activity" src="https://raw.githubusercontent.com/DoctorLai/SnakeGame/badges/.github/badges/commit-activity.svg">
  <a href="https://github.com/doctorlai/snakegame/issues"><img alt="GitHub open issues" src="https://raw.githubusercontent.com/DoctorLai/SnakeGame/badges/.github/badges/issues.svg"></a>
  <a href="https://github.com/doctorlai/snakegame/pulls"><img alt="GitHub open pull requests" src="https://raw.githubusercontent.com/DoctorLai/SnakeGame/badges/.github/badges/pull-requests.svg"></a>
  <img alt="Top language" src="https://raw.githubusercontent.com/DoctorLai/SnakeGame/badges/.github/badges/top-language.svg">
  <img alt="Language count" src="https://raw.githubusercontent.com/DoctorLai/SnakeGame/badges/.github/badges/language-count.svg">
  <img alt="Repository size" src="https://raw.githubusercontent.com/DoctorLai/SnakeGame/badges/.github/badges/repo-size.svg">
  <img alt="Code size" src="https://raw.githubusercontent.com/DoctorLai/SnakeGame/badges/.github/badges/code-size.svg">
  <a href=".github/workflows/language-badge.yml"><img alt="JavaScript percentage" src="https://raw.githubusercontent.com/DoctorLai/SnakeGame/badges/.github/badges/javascript.svg"></a>
</p>

</details>

[Chrome Web Store](https://chromewebstore.google.com/detail/simple-snake-game/fbbeckekbefhhmabpfjgpjobkmnfjbec) ·
[Tutorial](https://doctorlai.github.io/SnakeGame/) · [Ask DeepWiki](https://deepwiki.com/doctorlai/snakegame)

<p align="left">
  <img height="450px" src="docs/popup.png" alt="Simple Snake Game screenshot">
  <img height="450px" src="https://github.com/user-attachments/assets/4f40a665-717d-4fc4-a256-36b494158470" alt="Game Over screen with the final score" />
</p>

## Features

- **Classic Snake gameplay** rendered on an HTML5 canvas.
- **Keyboard and touch controls**: arrows, WASD, and swipe gestures on touch screens.
- **Pause / resume** with the space bar.
- **Game Over screen** showing your score, with press-any-key (or tap) to restart.
- **Selectable speed**: Slow, Normal, Fast, or Auto (speeds up as you grow).
- **Wall mode toggle**: die on the walls or pass through them.
- **Best-score tracking** synced across devices via `chrome.storage.sync`.
- **Fair apple spawns** on an empty cell whenever one is available.
- **Fullscreen mode** for browser play: scale the board up to fill your screen.
- **25 languages** out of the box (see [Internationalization](#internationalization)).
- **Fully offline** and self-contained: no tracking, no network calls.

## Controls

| Action                    | Keyboard           | Touch             |
| ------------------------- | ------------------ | ----------------- |
| Move up                   | `ArrowUp` / `W`    | Swipe up          |
| Move down                 | `ArrowDown` / `S`  | Swipe down        |
| Move left                 | `ArrowLeft` / `A`  | Swipe left        |
| Move right                | `ArrowRight` / `D` | Swipe right       |
| Pause / resume            | `Space`            | -                 |
| Restart (after Game Over) | Any key            | Tap               |
| Fullscreen (browser)      | `Esc` exits        | Fullscreen button |

From the Chrome toolbar popup, **Fullscreen** can open a new game in a separate
window. Close that window with `Ctrl+W` (`Cmd+W` on Mac).

## Play

- **Chrome Web Store:** <https://chromewebstore.google.com/detail/simple-snake-game/fbbeckekbefhhmabpfjgpjobkmnfjbec>
- **Play in the browser:** <https://helloacm.com/static/game/snake/>

### Install from source (developer mode)

1. Clone this repository (see below).
2. Open `chrome://extensions` in Chrome.
3. Enable **Developer mode** (top-right).
4. Click **Load unpacked** and select the [`snake/`](snake) folder.
5. Open the popup and play.

## Development

```bash
git clone https://github.com/doctorlai/snakegame.git
cd snakegame
nvm use
npm install
```

| Task                   | Command                |
| ---------------------- | ---------------------- |
| Run project checks     | `npm run check`        |
| Run the test suite     | `npm test`             |
| Watch mode             | `npm run test:watch`   |
| Coverage report        | `npm run coverage`     |
| Lint                   | `npm run lint`         |
| Auto-fix lint          | `npm run lint:fix`     |
| Format files           | `npm run format`       |
| Check formatting only  | `npm run format:check` |
| Validate metadata/i18n | `npm run validate`     |
| Build the store `.zip` | `npm run build`        |
| Build tutorial site    | `npm run build:site`   |
| Build README badges    | `npm run build:badges` |
| Check, then build      | `npm run release`      |

The [badge workflow](.github/workflows/language-badge.yml) publishes the repository
activity and language SVGs to the `badges` branch daily and on pushes to `main`.
To preview them in `dist/badges/`, run `npm run build:badges` with the GitHub CLI
(`gh`) signed in.

All game logic lives in the pure, framework-free [`snake/js/engine.js`](snake/js/engine.js)
module, which is what makes it easy to unit-test. The browser-facing code in
[`snake/js/game.js`](snake/js/game.js) is a thin adapter that wires the engine to
the DOM, canvas and keyboard.

## Building for the Chrome Web Store

Produce an upload-ready archive with:

```bash
npm run build
```

This writes `dist/simple-snake-game-v<version>.zip` (the version is read from
[`snake/manifest.json`](snake/manifest.json)). The archive contains the contents
of [`snake/`](snake) with `manifest.json` at its root, which is exactly what the
[Chrome Web Store Developer Dashboard](https://chrome.google.com/webstore/devconsole)
expects. Use `npm run release` to run the full check suite before packaging. When
submitting the archive, use [`store-listing/description.md`](store-listing/description.md)
as the dashboard description.

## Tutorial site

`npm run build:site` builds the [tutorial](https://doctorlai.github.io/SnakeGame/)
from [`docs/`](docs) into `dist/site/`. CI deploys that directory to GitHub Pages
on pushes to `main`. To turn ads on or off or change the AdSense client ID, edit
[`docs/site.json`](docs/site.json).

## Quality checks

The engine is covered by a [Vitest](https://vitest.dev/) test suite under
[`tests/`](tests). Coverage thresholds, ESLint, and Prettier formatting are
enforced locally and in CI. The aggregate check also validates package metadata,
all translation files, and the production archive:

```bash
npm run check
```

Continuous integration runs the full check command on Node 22 and 24 for
every push and pull request via [GitHub Actions](.github/workflows/ci.yml). Pull
requests also receive a detailed, automatically updated coverage comment from
the [coverage reporting workflow](.github/workflows/coverage-report.yml).

## Project structure

```
snakegame/
├── snake/                 # The Chrome extension
│   ├── manifest.json      # Manifest V3 definition
│   ├── main.html          # Popup UI
│   ├── js/
│   │   ├── engine.js      # Pure, unit-tested game logic
│   │   ├── game.js        # DOM/Canvas adapter
│   │   ├── main.js        # Settings + initialization
│   │   ├── translate.js   # i18n helpers
│   │   └── background.js  # Service worker
│   ├── lang/              # In-app UI translations (25 languages)
│   ├── _locales/          # Chrome Web Store locale metadata (25 languages)
│   ├── css/ / bs/         # Styles and Bootstrap CSS
│   └── images/
├── docs/                  # Tutorial site and its AdSense settings
├── tests/                 # Vitest unit tests
├── scripts/               # Build tooling (store .zip, tutorial site, and badges)
├── .github/workflows/     # CI pipeline
└── package.json
```

## Internationalization

Both the in-app UI (under [`snake/lang/`](snake/lang)) and extension metadata
(under [`snake/_locales/`](snake/_locales)) are localized into **25 languages**.
Language availability is presented through Chrome's localization controls rather
than repeated as keywords in the store description.

Contributions for new languages — or improvements to existing translations — are
very welcome. See [CONTRIBUTING.md](CONTRIBUTING.md#translations) for how the two
translation layers fit together.

`npm run validate` checks that every locale is valid, every UI translation has
the same keys, and every language is registered in the page and translation
switch.

## Ideas and roadmap

Want to help? These are great ways to contribute:

- Optional sound effects with a mute setting.
- Selectable color themes.
- Obstacles and difficulty levels.
- Keyboard shortcut hints inside the settings tab.
- More languages beyond the current 25.

Open an issue to discuss an idea before sending a larger pull request.

## Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md), open an
issue with one of the templates under
[`.github/ISSUE_TEMPLATE`](.github/ISSUE_TEMPLATE), and follow the checklist in the
[pull request template](.github/PULL_REQUEST_TEMPLATE.md) when you send a change.

## Security

Found a vulnerability? Please review our [Security Policy](SECURITY.md) and report
it privately instead of opening a public issue.

## Privacy

Simple Snake Game is fully offline and collects no personal data — it only stores
your game settings via `chrome.storage.sync`. The tutorial site uses Google
Analytics and AdSense. See the [Privacy Policy](PRIVACY.md) for details.

## Support

For installation help, bug reports, and feature requests, see
[SUPPORT.md](SUPPORT.md). Security issues must follow the private process in
[SECURITY.md](SECURITY.md).

If you enjoy the game, you can also support development and maintenance:

- [Buy me a coffee](https://buymeacoffee.com/y0btg5r)

Many thanks!

## Changelog

Release notes are maintained in [CHANGELOG.md](CHANGELOG.md).

## License

Released under the [MIT License](LICENSE).
