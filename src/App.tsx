import { useState } from "react";
import Footer from "./components/Footer";
import Header from "./components/Header";
import StitchGrid from "./components/StitchGrid";
import { DEFAULT_STITCH_ID } from "./data/stitches";

function App() {
  // The selected stitch for this page session. It starts as the default
  // (Half Double) and lives only in memory, so a refresh resets it to the
  // default. It is always a valid stitch id, so later features (preview,
  // directions) can read it from here and use findStitch() for the full data.
  const [selectedStitchId, setSelectedStitchId] =
    useState<string>(DEFAULT_STITCH_ID);

  return (
    <div className="mx-auto flex min-h-svh w-full max-w-[1200px] flex-col gap-10 px-16 py-12">
      <Header />
      <main className="flex flex-1 items-start gap-12">
        {/* Blanket choices column. Color and pattern sections come in later stories. */}
        <div className="flex w-[576px] shrink-0 flex-col gap-8">
          <StitchGrid
            selectedId={selectedStitchId}
            onSelect={setSelectedStitchId}
          />
        </div>
        {/* The blanket preview column goes here in a later epic. */}
      </main>
      <Footer />
    </div>
  );
}

export default App;
