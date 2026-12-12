# Blanket Bloom

Blanket Bloom is a single-page web app that helps crocheters plan a blanket before they start. You pick a stitch, a color palette and a pattern, see a picture of the finished blanket, and get written directions in US crochet terms.

It is a portfolio project. Work is tracked in Jira project **BB**.

## Links

- PRD: [docs/prd/blanket-bloom-v1-prd.md](docs/prd/blanket-bloom-v1-prd.md) (exported from the [Google Doc](https://docs.google.com/document/d/1tz6HsifNvGfgb0oXS2ZFV6YjknZp2ZOnECkxIcODZ0Q/edit), which is the source of truth)
- Scoping decisions: [docs/scoping-decisions.md](docs/scoping-decisions.md)
- Figma design: [Blanket Bloom](https://www.figma.com/design/lT9oPBN9WmwraJHZvTSNrl/Blanket-Bloom), with tokens and specs in [design/design-notes.md](design/design-notes.md)
- Jira: [Blanket Bloom board](https://blanketbloom.atlassian.net/jira/software/projects/BB)

## Stack

- [Vite](https://vite.dev/) for the dev server and build
- [React](https://react.dev/) with TypeScript 7 in strict mode
- [Tailwind CSS](https://tailwindcss.com/) v4 for styling
- [Vitest](https://vitest.dev/) and Testing Library for tests
- [Oxlint](https://oxc.rs/docs/guide/usage/linter) for linting and [Prettier](https://prettier.io/) for formatting
- npm, with Node pinned in [`.nvmrc`](.nvmrc)
- GitHub Actions runs lint, tests and build on every pull request

## Getting started

You need Node 26 (see `.nvmrc`; with nvm, run `nvm use`).

```sh
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

### Commands

| Command                | What it does                        |
| ---------------------- | ----------------------------------- |
| `npm run dev`          | Start the dev server                |
| `npm run build`        | Type-check and build for production |
| `npm run preview`      | Serve the production build locally  |
| `npm run lint`         | Lint with Oxlint                    |
| `npm run format`       | Format all files with Prettier      |
| `npm run format:check` | Check formatting without changing   |
| `npm run test`         | Run tests once                      |
| `npm run test:watch`   | Run tests in watch mode             |

## Project layout

- `src/`: app code
- `docs/`: project docs (PRD, scoping decisions)
- `design/`: exported wireframes
- `assets/`: stitch swatch and texture images, with [attribution](assets/ATTRIBUTION.md)

## Branching model

- `main`: released, working code. Protected; nobody pushes to it directly.
- `epic/BB-<number>-<name>`: one branch per Jira epic, branched from `main`.
- `BB-<number>-<name>`: one branch per Jira story, branched from its epic branch.

Story pull requests go into their epic branch. When an epic is finished, its branch is merged into `main`.

Every commit message and pull request title starts with the Jira key, for example `BB-8: Add CI workflow`.

## License

Code is under the [MIT License](LICENSE). Third-party images and other assets keep their own licenses, recorded in [assets/ATTRIBUTION.md](assets/ATTRIBUTION.md).
