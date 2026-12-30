import { useState } from "react";
import ColorPalette from "./components/ColorPalette";
import Footer from "./components/Footer";
import Header from "./components/Header";
import PatternGrid from "./components/PatternGrid";
import StitchGrid from "./components/StitchGrid";
import {
  clearSecondColor,
  countColors,
  DEFAULT_PALETTE,
  setPaletteColor,
  type Palette,
} from "./data/palette";
import { DEFAULT_PATTERN_ID } from "./data/patterns";
import { DEFAULT_STITCH_ID } from "./data/stitches";

function App() {
  // The selected stitch for this page session. It starts as the default
  // (Half Double) and lives only in memory, so a refresh resets it to the
  // default. It is always a valid stitch id, so later features (preview,
  // directions) can read it from here and use findStitch() for the full data.
  const [selectedStitchId, setSelectedStitchId] =
    useState<string>(DEFAULT_STITCH_ID);

  // The palette for this page session, also reset by a refresh. Later features
  // (preview, directions) can read it from here.
  const [palette, setPalette] = useState<Palette>(DEFAULT_PALETTE);

  // The selected pattern for this page session, also reset by a refresh. It is
  // always a valid pattern id; use findPattern() for the full data.
  const [selectedPatternId, setSelectedPatternId] =
    useState<string>(DEFAULT_PATTERN_ID);

  // Striped and Border need two colors, so deleting color-2 also goes back to
  // Solid. The old pattern isn't remembered if a second color is added again.
  function deleteSecondColor() {
    setPalette(clearSecondColor);
    setSelectedPatternId(DEFAULT_PATTERN_ID);
  }

  return (
    <div className="mx-auto flex min-h-svh w-full max-w-[1200px] flex-col gap-10 px-16 py-12">
      <Header />
      <main className="flex flex-1 items-start gap-12">
        {/* Blanket choices column. */}
        <div className="flex w-[576px] shrink-0 flex-col gap-8">
          <StitchGrid
            selectedId={selectedStitchId}
            onSelect={setSelectedStitchId}
          />
          <ColorPalette
            palette={palette}
            onColorChange={(slot, color) =>
              setPalette((current) => setPaletteColor(current, slot, color))
            }
            onDeleteSecondColor={deleteSecondColor}
          />
          <PatternGrid
            selectedId={selectedPatternId}
            colorCount={countColors(palette)}
            onSelect={setSelectedPatternId}
          />
        </div>
        {/* The blanket preview column goes here in a later epic. */}
      </main>
      <Footer />
    </div>
  );
}

export default App;
