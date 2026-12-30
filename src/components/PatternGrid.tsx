import { patterns } from "../data/patterns";
import PatternCard from "./PatternCard";

type PatternGridProps = {
  /** Id of the selected pattern. */
  selectedId: string;
  onSelect: (id: string) => void;
};

function PatternGrid({ selectedId, onSelect }: PatternGridProps) {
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
            state={pattern.id === selectedId ? "Selected" : "Unselected"}
            onSelect={onSelect}
          />
        ))}
      </div>
    </section>
  );
}

export default PatternGrid;
