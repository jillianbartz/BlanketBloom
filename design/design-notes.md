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
| dark-green  | `#3C4D3E` | `dark-green`  | Main text, headings, Delete button      |
| light-green | `#527553` | `light-green` | Footer text, selected outlines, accents |
| pink        | `#EECAC1` | `pink`        | Borders, dividers, selected card fill   |
| cream       | `#FFF3E7` | `cream`       | Page background                         |

Grays for disabled pattern cards, taken from the Disabled variants. They aren't in the Design Tokens frame:

| Hex       | Tailwind name     | Used for                                   |
| --------- | ----------------- | ------------------------------------------ |
| `#ECEDE9` | `disabled-fill`   | Card background                            |
| `#D3D6CF` | `disabled-border` | Card border                                |
| `#92958F` | `disabled-text`   | Card label                                 |
| `#AEAEAE` | `disabled-main`   | Graphic, in place of green, at 75% opacity |
| `#D2D2D2` | `disabled-accent` | Graphic, in place of pink, at 75% opacity  |

Colors seen in the wireframes but **not yet tokens** (they belong to later stories):

- `#F8E8DB`: blanket preview panel background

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
- **Color palette** (node 21:7): title in Macondo 25.5px, then a 576px row of three equal columns with 14px gaps: color 1, color 2 and the picker.
  - **Color boxes:** 152px high with 10px corners. The selected box has a 1px light-green border, the other a 1px pink border. The hex code is below in DM Sans 11px, or "#" when the box is empty.
  - **Delete button** (node 156:227): 56 × 24 with 8px corners, dark-green with cream DM Sans Medium 11px text. It sits on color 2's hex code line, right-aligned, and only shows when color 2 has a color.
  - **Picker** (node 21:52): 112px high color area, 10px hue bar and 39px hex field with 10px gaps, starting 6px below the top of the boxes. Built with [react-colorful](https://github.com/omgovich/react-colorful).
- **Pattern** (node 21:8): title in Macondo 25.5px, then a row of three cards (Solid, Striped, Border) with 12px gaps.
  - **Unselected card:** 1px pink border, 12px corners and 10px padding, with a DM Sans 12px label 10px below the graphic.
  - **Selected card** (node 83:3969): 2px light-green border and no fill, unlike the selected stitch card.
  - **Disabled card** (node 83:3954): same size as Unselected, in the disabled grays, with the whole card at 72% opacity. Used for Striped and Border while the palette has one color.
  - **Graphics:** 42px high with 6px corners, always light-green and pink (or gray when disabled). Striped has six 7px bands. Border has a 6px pink edge. They don't follow the user's palette.
- **Footer** (node 21:11): "Made with ♡ by Jillian Bartz", Macondo 15.5px, line-height 21px, light-green, centered.

Several Figma layer names are out of date (for example, the tagline layer is named "Choose your stitches. Find your colors. Make it yours."). Build from the visible text, not the layer names.

## Where the app differs from Figma

These differences are on purpose:

- **Picker color on page load:** the picker starts on color 1's green (`#527553`). Figma shows cream (`#FFF3E7`).
- **Picker handle:** has a thin cream ring, so the dark handle stays visible on dark colors.
- **Hex codes below the boxes:** always sit on a 24px line. In Figma they move down 4px when color 2 is filled, which would make the text jump.
- **Pattern card widths:** all three are 184px, to line up with the stitch cards. In Figma they are 185, 185 and 181px.
- **Selected pattern card height:** the same as the others (91px). In Figma it is 2px taller, which would make the page shift on each click.
- **Disabled pattern cards:** the mouse pointer shows a "not allowed" sign. Figma doesn't specify a pointer.
- **Keyboard focus:** the control in use gets a 2px dark-green outline. Figma has no focus style.

The selected border is the same green as the default color, so color 1 doesn't look selected on page load. That matches Figma and is a PM decision.

## Exports in this folder

| File                             | Figma frame                                      |
| -------------------------------- | ------------------------------------------------ |
| `wireframe-default.png`          | Blanket builder (STATE: DEFAULT), 21:2           |
| `wireframe-selection-change.png` | Blanket builder (STATE: SELECTION CHANGE), 55:5  |
| `wireframe-generate-update.png`  | Blanket builder (STATE: GENERATE UPDATE), 55:228 |
| `user-interaction-flow.png`      | User Interaction Flow, 13:2                      |

Exported on 2026-12-30. Re-export when the Figma file changes.
