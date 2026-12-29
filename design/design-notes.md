# Design notes

- **Figma file:** [Blanket Bloom](https://www.figma.com/design/lT9oPBN9WmwraJHZvTSNrl/Blanket-Bloom). Sharing should be view-only for anyone with the link (a Figma setting the PM manages).
- **Full design document:** [Confluence](https://blanketbloom.atlassian.net/wiki/x/AYAF)

### Figma pages

| Page                  | What's on it                                                                                                         | Link                                                                                                           |
| --------------------- | -------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| User Interaction Flow | Flowchart of the builder: stitch, color, pattern, render, generate                                                   | [Open](https://www.figma.com/design/lT9oPBN9WmwraJHZvTSNrl/Blanket-Bloom?node-id=0-1&t=xwomafG6zOtM4zPq-1)     |
| Wireframe             | The blanket builder in its 3 states (default, selection change, generate update)                                     | [Open](https://www.figma.com/design/lT9oPBN9WmwraJHZvTSNrl/Blanket-Bloom?node-id=20-2&t=xwomafG6zOtM4zPq-1)    |
| Prototype             | Step-by-step prototype screens: pick a stitch, add 2 colors, choose a pattern, generate the blanket and instructions | [Open](https://www.figma.com/design/lT9oPBN9WmwraJHZvTSNrl/Blanket-Bloom?node-id=83-4134&t=xwomafG6zOtM4zPq-1) |
| Resources             | Design Tokens frame (colors, fonts) and the component library                                                        | [Open](https://www.figma.com/design/lT9oPBN9WmwraJHZvTSNrl/Blanket-Bloom?node-id=83-2877&t=xwomafG6zOtM4zPq-1) |

## Design tokens

The Figma file has no Figma Variables. Tokens are documented in the **Design Tokens** frame on the **Resources** page, and that frame is the source of truth. The same values are set in Tailwind's `@theme` block in [`src/index.css`](../src/index.css).

### Colors

| Name        | Hex       | Tailwind name | Used for                                |
| ----------- | --------- | ------------- | --------------------------------------- |
| dark-green  | `#3C4D3E` | `dark-green`  | Main text, headings                     |
| light-green | `#527553` | `light-green` | Footer text, selected outlines, accents |
| pink        | `#EECAC1` | `pink`        | Borders, dividers, selected card fill   |
| cream       | `#FFF3E7` | `cream`       | Page background                         |

Colors seen in the wireframes but **not yet tokens** (they belong to later stories):

- `#F8E8DB`: blanket preview panel background
- `#ECEDE9`, `#D3D6CF`, `#92958F`: disabled pattern cards

### Fonts

| Font                                                 | Role                      | Weights used            | Tailwind name  |
| ---------------------------------------------------- | ------------------------- | ----------------------- | -------------- |
| [Macondo](https://fonts.google.com/specimen/Macondo) | Titles, headings, footer  | Regular 400             | `font-display` |
| [DM Sans](https://fonts.google.com/specimen/DM+Sans) | Body and description text | Regular 400, Medium 500 | `font-body`    |

Both fonts load from Google Fonts (see `index.html`). License details are in [assets/ATTRIBUTION.md](../assets/ATTRIBUTION.md).

## Layout (desktop, 1200px wide frame)

- **Page:** 64px left and right padding, 48px top and bottom, 40px between sections, cream background. Mobile is out of scope for V1.
- **Header** (Figma node 21:3): centered column with 12px gap and 32px bottom padding, plus a 1px pink bottom border.
  - Title "Blanket Bloom": Macondo 59px, line-height 1.45, dark-green.
  - Tagline "Where your next crochet project blooms": DM Sans 16px, line-height 1.45, dark-green.
- **Flower corners** (nodes 53:2 and 53:703): 180 × 140 each, 28px from the top and 36px from the left and right edges of the frame. The right one is the left one mirrored.
- **Footer** (node 21:11): "Made with ♡ by Jillian Bartz", Macondo 15.5px, line-height 21px, light-green, centered.

Several Figma layer names are out of date (for example, the tagline layer is named "Choose your stitches. Find your colors. Make it yours."). Build from the visible text, not the layer names.

## Exports in this folder

| File                             | Figma frame                                      |
| -------------------------------- | ------------------------------------------------ |
| `wireframe-default.png`          | Blanket builder (STATE: DEFAULT), 21:2           |
| `wireframe-selection-change.png` | Blanket builder (STATE: SELECTION CHANGE), 55:5  |
| `wireframe-generate-update.png`  | Blanket builder (STATE: GENERATE UPDATE), 55:228 |
| `user-interaction-flow.png`      | User Interaction Flow, 13:2                      |

Exported on 2026-12-11. Re-export when the Figma file changes.
