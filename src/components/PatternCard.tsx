import type { Pattern, PatternState } from "../data/patterns";
import PatternGraphic from "./PatternGraphic";

type PatternCardProps = {
  pattern: Pattern;
  state: PatternState;
};

// Only the Unselected style exists so far. BB-21 adds Selected and BB-20 adds
// Disabled.
function PatternCard({ pattern, state }: PatternCardProps) {
  return (
    <figure
      data-state={state}
      className="flex flex-col gap-[10px] rounded-xl border border-pink p-[10px]"
    >
      <PatternGraphic graphic={pattern.graphic} />
      <figcaption className="text-center text-xs leading-[1.45]">
        {pattern.name}
      </figcaption>
    </figure>
  );
}

export default PatternCard;
