> Exported from the [Google Doc PRD](https://docs.google.com/document/d/1tz6HsifNvGfgb0oXS2ZFV6YjknZp2ZOnECkxIcODZ0Q/edit) on 2026-12-29. The Google Doc is the source of truth; re-export when it changes.

# **V1 Product Requirements Document**

| Target Release | TBD |
| :---- | :---- |
| **Epic Release** | V1 |
| **Summary** | This is the first version of Blanket Bloom, so it includes all basic features for release |
| **Document Status** | Draft |
| **Document Owner** | Jillian Bartz |
| **Designer / Developer** | Jillian Bartz \+ v0 \+ Figma |

## **Goals**

> * Create the first release of the Blanket Bloom product, including only the basic features that are core to the product (MVP)  
> * Allow users to input their blanket preferences (stitch, colors, and pattern) to then have a visual display of the blanket with corresponding written pattern directions  
> * Ensure a working product is released by the target date (TBD) and provides accurate results for users, as measured by the success criteria below  
> * Create full documentation for the starting product, allowing for buildable features for future versions

### **Success Criteria**

> * **Accuracy:** The author (Jillian) crochets a sample row of the generated directions for each stitch and checks that the result matches the directions.  
> * **Visualizer speed:** The visualizer updates within 1 second of a render button click.  
> * **Flow:** For now, the author (Jillian) goes through the builder alone (one tester) and checks that the directed flow is followed.  
> * **Dates:** TBD. The author (Jillian) will set dates as documentation and building progress.

## **Background & Motivation**

Blanket Bloom V1 aims to create a virtual blanket visualizer for crocheters that includes customizations of stitch, color palette, and color patterns. Gathered from online forums (r/crochet), crocheters often struggle with committing to a project due to the uncertainty of how their selected stitch, color, or pattern will turn out. This maps to the [Discovery page's pain points](https://app.notion.com/p/Discovery-3d84441e9f5780f5b82be9e46c7b8431?source=copy_link): \#1 Visualizing & Commitment, \#2 Stitch Choice, and \#3 Color Palette Selection. Blanket Bloom's goal is to alleviate that anxiety by providing a visual representation of their project before they start. In addition to this, Blanket Bloom's selection process, providing examples of different stitches and colors, can help users plan out a project if they are struggling with ideas.  
Blanket Bloom is a website that guides users through a sequence on one page: select a stitch (from a variety of 5-8 stitches), pick 1-2 colors from a hex code color picker, choose a pattern for those specific colors (\~3 pattern options), and see a virtual display of what the blanket will look like with those selections. The page also shows the blanket's dimensions and the recommended yarn weight and hook size. Once the user is happy with their selections, Blanket Bloom will output a written pattern in US terms, including the stitch, the stitch counts for the blanket size and yarn weight, and when to do color changes for the crocheter to follow for their project.

## **Assumptions**

> * Users are familiar with crocheting and know how to follow written pattern instructions  
> * All blankets use one fixed size and one static yarn weight in V1. The page displays the blanket's dimensions and the recommended yarn weight and hook size. The yarn weight does not depend on the stitch, and the directions adjust each stitch pattern to fit the blanket size and yarn weight. V1 uses a static yarn weight of Category 4 (Medium) and static blanket dimensions of 50" x 60". Medium is the most common yarn weight, and 50" x 60" is a standard throw blanket size, a good middle ground between a baby blanket and larger sizes.  
> * No AI runs at runtime. A backend algorithm (built with AI assistance) generates the stitch directions, and the visualizer displays stitches and colors using recolored stitch texture images.  
> * Blanket Bloom's stitch library will include accurate stitch pattern directions sourced from open-licensed online resources  
> * Directions are written in US crochet terms only

## **Requirements**

| Title | User Story | Why It's Here | Jira Link |
| :---- | :---- | :---- | :---- |
| Stitch Library & Selection | As a crocheter, I want to view a collection of stitches and select one, so that I can view and compare different stitches for my crochet project. | User research: [Pain Point \#2](https://app.notion.com/p/Discovery-3d84441e9f5780f5b82be9e46c7b8431?source=copy_link#3eb4441e9f5780f99442c265c7912995) (Stitch Choice), in part. Users struggled to turn a vague preference into a concrete stitch choice without a way to browse and compare options. The stitch library covers this browsing and choosing half; catching a bad stitch and color combination before starting is covered by the Blanket Visualizer.  | [Link](https://blanketbloom.atlassian.net/browse/BB-1?atlOrigin=eyJpIjoiMWU3YTQ5MjA3ZjQxNGVmYmIxNzRlMjczY2ZmMGU3NzAiLCJwIjoiaiJ9) |
| Color Selection | As a crocheter, I want to select colors and build my own color palette with a hex code picker, so that I can visualize different colors for my crochet project. | User research: [Pain Point \#3](https://app.notion.com/p/Discovery-3d84441e9f5780f5b82be9e46c7b8431?source=copy_link#3eb4441e9f57803ab144ea582c66eac7) (Color Palette Selection), in part. Choosing colors is the base of generating any blanket. Palette generation and pre-made palettes are deferred to V2 as an upgrade to this feature. | [Link](https://blanketbloom.atlassian.net/browse/BB-2?atlOrigin=eyJpIjoiNWMwYzViYzNiY2VmNDRhMmI0NTcxOWI2OTc2ZjNhMTYiLCJwIjoiaiJ9) |
| Pattern Selection | As a crocheter, I want to choose a pattern for the selected colors in the palette I built, so that I can decide how my colors are arranged on my blanket. | Product necessity: colored patterns are essential to blanket building, and a base pattern option is needed to apply chosen colors to a blanket. Related user research: [Pain Point \#3](https://app.notion.com/p/Discovery-3d84441e9f5780f5b82be9e46c7b8431?source=copy_link#3eb4441e9f57803ab144ea582c66eac7) includes posts about border colors and color order. | [Link](https://blanketbloom.atlassian.net/browse/BB-3?atlOrigin=eyJpIjoiOTIzNDA1NTJiZmIxNDJlYzk2OGI3OTJkMTA1NmQ2ZGIiLCJwIjoiaiJ9) |
| Written Pattern Instructions | As a crocheter, I want a written pattern with my chosen stitch, colors, and pattern, so that I can accurately crochet my blanket design from the visualizer. | Product necessity: without directions the product is not fully functional, and the directions need a fixed size and yarn weight to produce stitch counts. Competitive analysis: Blanket Bloom produces directions as output, where Yarnify3D needs a pattern as input, and Easy Crochet's standalone Blanket Resizing Calculator is the closest comparison for the sizing logic. Custom sizing is deferred to V2, and the algorithm is built to support it. Not tied directly to a user pain point from research.  | [Link](https://blanketbloom.atlassian.net/browse/BB-5) |
| Blanket Visualizer | As a crocheter, I want to view my selected stitch, color palette, and pattern, so that I can see a mockup of the final result before starting a long-term crochet blanket project. | User research: [Pain Point \#1](https://app.notion.com/p/Discovery-3d84441e9f5780f5b82be9e46c7b8431?source=copy_link#3eb4441e9f578066a836cd4de63ab38d) (Visualizing & Commitment) and [Pain Point \#2](https://app.notion.com/p/Discovery-3d84441e9f5780f5b82be9e46c7b8431?source=copy_link#3eb4441e9f5780f99442c265c7912995) (catching a bad stitch, color, and texture combination before starting). Competitive analysis: Crochet Studio's visualizer drew the most positive feedback, and Blanket Bloom extends it to multiple stitch textures. | [Link](https://blanketbloom.atlassian.net/browse/BB-6) |
| Stitch Library & Selection | **DEVELOPER:** I need a static library that includes a list of 6 stitches, with stitch close-up images associated with each stitch. | Supports the story above. | [Link](https://blanketbloom.atlassian.net/browse/BB-1) |
| Color Selection | **DEVELOPER:** I need to use a hex code color picker and store the colors in two fixed positions, color-1 and color-2. | Supports the story above. | [Link](https://blanketbloom.atlassian.net/browse/BB-2?atlOrigin=eyJpIjoiNWMwYzViYzNiY2VmNDRhMmI0NTcxOWI2OTc2ZjNhMTYiLCJwIjoiaiJ9) |
| Pattern Selection | **DEVELOPER:** I need to give 3 static pattern options (solid color, striped, and solid color with colored border) and store these patterns for instructions and the visualizer. | Supports the story above. | [Link](https://blanketbloom.atlassian.net/browse/BB-3?atlOrigin=eyJpIjoiOTIzNDA1NTJiZmIxNDJlYzk2OGI3OTJkMTA1NmQ2ZGIiLCJwIjoiaiJ9) |
| Written Pattern Instructions | **DEVELOPER:**I need a backend algorithm that uses the stored stitch directions, the user's selections, and a static blanket size and yarn weight to output the written pattern. I also need the page to display the blanket's dimensions, yarn weight, and hook size, with a generate button that shows the pattern.  | Supports the story above. | [Link](https://blanketbloom.atlassian.net/browse/BB-5) |
| Blanket Visualizer | **DEVELOPER:** I need to have a visualizer built on recolored stitch texture images that updates when the user requests a render. | Supports the story above. | [Link](https://blanketbloom.atlassian.net/browse/BB-6) |

## **User Interaction & Design**

The builder is a guided sequence on a single page: stitch, color, pattern, then generate. It starts with a default stitch, color, and pattern displayed. The visualizer updates upon render request, and the written directions are produced when the user generates them.

Full design documentation Confluence page [here](https://blanketbloom.atlassian.net/wiki/x/AYAF)  
![Blanket builder user flow](images/prd-user-flow.png)

## **Questions**

> * Can recolored texture images display each stitch accurately and clearly (not blurry) across the colors users can pick with an ideal runtime of 1 second? Ideally so, but the display should be more light-weight using a render button to prompt the rendering compared to a live-update upon every change.  
> * Can the stitch-count algorithm fit each stitch to the fixed blanket size and yarn weight accurately? To be tested with a crocheted swatch of each stitch, comparing measured gauge to the assumed gauge and checking counts against hand calculations.

## **What we're not doing**

> * **Custom blanket dimensions and yarn weight input:** Deferred to V2 to keep V1 an MVP. V1 uses one fixed blanket size and one static yarn weight.  
> * **Pre-generated color palette options:** This can be pushed into V2. Color selection is the main feature for generating a blanket, and palettes are an upgrade to that solution.  
> * **Live-updating visualizer:** To protect render performance in V1, the visualizer will update upon prompting. If the visualizer updates quickly and lightly, this can be added to V2 or V3.   
> * **Yarn brand shopping resources:** This can be pushed to V2 or V3, "nice to have"  
> * **Row counter:** Not related to core product  
> * **10+ Stitch options:** This can be pushed to V2, unnecessary to include vast stitch amounts in the initial release, but a "must-have" later down the line for more advanced users  
> * **Creating stitch instructions using AI:** In the author's experience, AI-generated stitch instructions have been unreliable, so we store and provide static stitch instructions. A backend algorithm (built with AI assistance, with no AI at runtime) customizes them to the blanket size and yarn weight.  
> * **US/UK Instructions Toggle:** Deferred. V1 focuses on the US only.

## **Risks & Dependencies**

> * **Stitch source accuracy:** The stitch library assumes the open-source resources it draws from are accurate. A scaled-down swatch of each stitch, crocheted from the generated directions, is the test.  
> * **Licensing:** Only open-licensed resources will be used for stitch directions and library images, and each source's attribution requirements will be checked. Generated visualizer images follow the terms of the tool that generates them.  
> * **Visualizer quality:** A recolored base image may display blurry or inaccurate across the colors the picker allows, and may look different from the library's close-up images. It may also take longer than 1 second to render, so V1 uses a render button instead of live updates. The visualizer is not 3D rendered.  
> * **Sizing algorithm:** Stitch counts depend on an assumed gauge for each stitch, so the finished blanket size is approximate. The algorithm is validated at one size only, and its handling of other sizes is unproven.  
> * **Directions clarity:** Directions may be hard for beginner/intermediate crocheters to follow. A non-author tester checks readability.  
> * **Visualizer and directions consistency:** Rows and color changes in the image must match the written directions. Both read from the same algorithm output.  
> * **Build order:** Epics build in sequence (stitch, color, pattern, written instructions, visualizer). Undecided pattern specifics block the written instructions and the visualizer.  
> * **Developer experience:** Recoloring texture images is new to the developer, so AI code assistance will be used, with the developer reviewing the results.
