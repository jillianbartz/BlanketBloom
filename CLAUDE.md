# Blanket Bloom

Blanket Bloom is a single-page web app that helps crocheters plan a blanket before they start: pick a stitch, pick colors, pick a pattern, see a visual of the blanket, and get written directions. It is a portfolio project. Jillian is the product manager; you are the software engineer.

## Roles

- Jillian (PM) owns scope, priorities, acceptance criteria, and every merge. You implement.
- Work comes from Jira stories in project **BB**. Don't start feature work without a story key unless I say so.
- If a story is unclear, conflicts with this file, or conflicts with another story, stop and ask. Don't resolve it silently.
- Don't expand scope. If you notice something worth doing outside the story, list it under "Follow-ups" in the PR instead of building it.
- Explain technical tradeoffs in plain terms. I have a CS degree and want to understand your decisions, but I'm not writing the code.

## Story workflow

1. **Read the story** from Jira (Atlassian MCP): description, acceptance criteria, testing notes, parent epic, and linked issues.
2. **Read the design** if the story has a Figma link (Figma MCP). Use it for layout and hierarchy. Flag anything in the design that conflicts with the acceptance criteria.
3. **Plan before coding.** Reply with: files you'll touch, your approach, how you'll verify each acceptance criterion, any new dependency and why, and open questions. Wait for my approval.
4. **Branch** from the story's epic branch (`epic/BB-<epic number>-<name>`) as `BB-<story number>-<short-name>`. If the epic branch doesn't exist yet, ask me.
5. **Implement** in small commits. Commit format: `BB-<number>: <summary>`.
6. **Verify**: run lint, tests, and build. Don't open a PR with failing checks unless I agree.
7. **Open a PR** with `gh pr create` into the epic branch, titled `BB-<number>: <story title>`, using the PR template below.
8. **Stop.** Never merge, never push to `main` or an epic branch, and don't change Jira status unless I ask.

### PR description template

```
## Story
BB-<number> – <link>

## What changed
<2-5 bullets, plain language>

## Acceptance criteria
- [ ] <criterion> – how it was verified

## Screenshots
<for UI changes>

## Assumptions
<anything you decided without me>

## Follow-ups / out of scope
<things noticed but not built>
```

## Reference docs (read when needed, not every session)

- PRD: `docs/prd/blanket-bloom-v1-prd.md`
- Scoping decisions: `docs/scoping-decisions.md`

Read the relevant PRD section when a story touches requirements, scope,
or behavior the story doesn't fully spell out.

If sources conflict, the newest wins: Jira story > scoping decisions > PRD.
Flag any conflict in your plan instead of choosing silently.

<!-- ## V1 product rules (decided – don't change without me)

**General**
- No AI or LLM calls at runtime. Written directions come from deterministic stitch-count logic plus a template renderer.
- US crochet terms only. Use the term "yarn weight," not "gauge."
- One page, choices in any order. No accounts. State lives in the current session only; a refresh resets everything.
- Only open-licensed stitch images and directions. Record the source and license for each in `docs/CREDITS.md`.

**Stitch library**
- Exactly 6 stitches. A default stitch is selected on load.
- Each stitch has a swatch image (selection UI) and a separate texture image (visualizer).
- Stitch data lives in data files, not inside components.

**Colors**
- Hex picker plug-in `[e.g., Coloris – confirm]`. Up to 2 colors. Default is blue; deleting every color resets to blue.
- Users can add, delete, edit (by picking a new color), and type a hex code. A swap icon reorders colors. Duplicates are allowed.
- Invalid hex input shows an error.

**Patterns**
- Solid, striped, or solid with a colored border. Default is solid. No combined patterns.
- Striped and border need 2 colors and are blocked with 1.
- Deleting the second color while a 2-color pattern is selected switches to solid, and it stays solid until the user changes it.
- Stripe heights are whole multiples of the stitch's row repeat. Users can't change stripe or border width.

**Sizing and written directions**
- Fixed: 50" x 60" before an optional border, Category 4 (Medium) yarn, 5.5 mm hook. Show these to the user.
- Build the algorithm so size and yarn weight could become inputs later, but add no UI for them.
- A generate button produces the directions and is highlighted when the directions are out of date.
- The algorithm outputs row and color-change data that the visualizer uses.

**Visualizer**
- A static-size 2D rectangle (not 3D, not resizable) with an accurate number of rows.
- It updates only when the render button is clicked. The button is highlighted when the visual is out of date and disabled when nothing has changed.
- A default blanket shows on load. Show a loading animation while rendering and a retry option if rendering fails.

**Performance targets**
- Swatch images: 0.5 s. Color changes: 0.5 s. Render: 1 s after click. Directions: 2 s after click.

**Out of scope for v1:** custom sizes or yarn weights, UK terms, palette generation or premade palettes, gradients, live-updating visualizer or directions, printing or PDF, row counter, accounts or saved patterns, more stitches.

## Crochet accuracy

- Never invent stitch directions or stitch data. If a stitch is missing data the algorithm needs, stop and ask.
- Keep stitch-count logic in pure functions, separate from the UI, with unit tests. Include the hand-calculated examples I provide as test cases.
- Comment any non-obvious crochet math. -->

## Tech stack

- Build tool: Vite
- Framework: React
- Language: TypeScript 7 in strict mode. Avoid `any`.
- Styling: Tailwind CSS
- Testing: Vitest
- Linting and formatting: Oxlint and Prettier
- Package manager: npm. Commit `package-lock.json`.
- Node: the version pinned in `.nvmrc`
- CI: a GitHub Action runs lint, tests, and build on every PR
- Hosting (later): `[ ]`

### Commands

- Install: `npm install`
- Dev server: `npm run dev`
- Lint: `npm run lint`
- Format: `npm run format`
- Test: `npm run test`
- Build: `npm run build`

### Folders

- `src/` – app code
- `docs/` – project docs
- `design/` – exported wireframes
- `assets/` – stitch swatch and texture images

## Code conventions

- Prefer readable code over clever code. Keep components small.
- Don't add a dependency without naming it and the reason in your plan.
- This is a **public repo**. Never commit secrets, tokens, or `.env` files.

## Git and branches

- `main` – released, working code. Protected; never push to it.
- `epic/BB-<number>-<name>` – one per epic, branched from `main`. Never push to it directly.
- `BB-<number>-<name>` – one per story, branched from its epic branch.
- Story PRs go into the epic branch. I merge finished epics into `main`.
- Every commit and PR title starts with the Jira key.
