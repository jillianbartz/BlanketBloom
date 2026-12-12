import { stitches } from "../data/stitches";
import StitchCard from "./StitchCard";

function StitchGrid() {
  return (
    <section
      aria-labelledby="stitch-choice-heading"
      className="flex flex-col gap-4"
    >
      <div className="flex items-center leading-[1.45]">
        <h2
          id="stitch-choice-heading"
          className="flex-1 font-display text-[25.5px] font-normal"
        >
          Stitch choice
        </h2>
        <p className="text-xs">Choose one</p>
      </div>
      <ul className="grid grid-cols-3 gap-x-3 gap-y-4">
        {stitches.map((stitch) => (
          <li key={stitch.id}>
            <StitchCard stitch={stitch} />
          </li>
        ))}
      </ul>
    </section>
  );
}

export default StitchGrid;
