import { patterns, type Pattern, type PatternState } from "../data/patterns";
import PatternCard from "./PatternCard";

type PatternGridProps = {
  /** Id of the selected pattern. */
  selectedId: string;
  /** How many colors the palette has. Patterns that need more are Disabled. */
  colorCount: number;
  onSelect: (id: string) => void;
};

function PatternGrid({ selectedId, colorCount, onSelect }: PatternGridProps) {
  function stateOf(pattern: Pattern): PatternState {
    if (pattern.colorsNeeded > colorCount) return "Disabled";
    return pattern.id === selectedId ? "Selected" : "Unselected";
  }

  return (
    <section className="flex flex-col gap-[14px]">
      <h2
        id="pattern-heading"
        className="font-display text-[25.5px] leading-[31.9px] font-normal"
      >
        Pattern
      </h2>
      <div
        role="radiogroup"
        aria-labelledby="pattern-heading"
        className="grid grid-cols-3 gap-3"
      >
        {patterns.map((pattern) => (
          <PatternCard
            key={pattern.id}
            pattern={pattern}
            state={stateOf(pattern)}
            onSelect={onSelect}
          />
        ))}
      </div>
    </section>
  );
}

export default PatternGrid;
