import { patterns } from "../data/patterns";
import PatternCard from "./PatternCard";

function PatternGrid() {
  return (
    <section
      aria-labelledby="pattern-heading"
      className="flex flex-col gap-[14px]"
    >
      <h2
        id="pattern-heading"
        className="font-display text-[25.5px] leading-[31.9px] font-normal"
      >
        Pattern
      </h2>
      <ul className="grid grid-cols-3 gap-3">
        {patterns.map((pattern) => (
          <li key={pattern.id}>
            <PatternCard pattern={pattern} state="Unselected" />
          </li>
        ))}
      </ul>
    </section>
  );
}

export default PatternGrid;
