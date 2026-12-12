import { stitches } from "../data/stitches";
import StitchCard from "./StitchCard";

type StitchGridProps = {
  /** Id of the selected stitch, or null when none is selected. */
  selectedId: string | null;
  onSelect: (id: string) => void;
};

function StitchGrid({ selectedId, onSelect }: StitchGridProps) {
  return (
    <section className="flex flex-col gap-4">
      <div className="flex items-center leading-[1.45]">
        <h2
          id="stitch-choice-heading"
          className="flex-1 font-display text-[25.5px] font-normal"
        >
          Stitch choice
        </h2>
        <p className="text-xs">Choose one</p>
      </div>
      <div
        role="radiogroup"
        aria-labelledby="stitch-choice-heading"
        className="grid grid-cols-3 gap-x-3 gap-y-4"
      >
        {stitches.map((stitch) => (
          <StitchCard
            key={stitch.id}
            stitch={stitch}
            state={stitch.id === selectedId ? "Selected" : "Unselected"}
            onSelect={onSelect}
          />
        ))}
      </div>
    </section>
  );
}

export default StitchGrid;
