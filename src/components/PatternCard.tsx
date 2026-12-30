import type { Pattern, PatternState } from "../data/patterns";
import PatternGraphic from "./PatternGraphic";

type PatternCardProps = {
  pattern: Pattern;
  state: PatternState;
  onSelect: (id: string) => void;
};

// The Selected variant has a 2px border instead of 1px, so its padding is 1px
// smaller. That keeps every card the same size and stops the page shifting.
const cardStyles: Record<PatternState, string> = {
  Selected: "border-2 border-light-green p-[9px]",
  Unselected: "border border-pink p-[10px]",
  Disabled:
    "border border-disabled-border bg-disabled-fill p-[10px] text-disabled-text opacity-72",
};

// Each card is a radio option: one pattern can be chosen at a time, and
// clicking the chosen pattern again changes nothing. A disabled card can't be
// chosen by mouse or keyboard.
function PatternCard({ pattern, state, onSelect }: PatternCardProps) {
  const disabled = state === "Disabled";

  return (
    <label
      className={`block ${disabled ? "cursor-not-allowed" : "cursor-pointer"}`}
    >
      <input
        type="radio"
        name="pattern"
        value={pattern.id}
        checked={state === "Selected"}
        disabled={disabled}
        onChange={() => onSelect(pattern.id)}
        aria-label={pattern.name}
        className="peer sr-only"
      />
      <figure
        data-state={state}
        className={`flex flex-col gap-[10px] rounded-xl outline-offset-2 outline-dark-green peer-focus-visible:outline-2 ${cardStyles[state]}`}
      >
        <PatternGraphic graphic={pattern.graphic} disabled={disabled} />
        {/* Hidden from screen readers: the radio already gives the name. */}
        <figcaption
          aria-hidden="true"
          className="text-center text-xs leading-[1.45]"
        >
          {pattern.name}
        </figcaption>
      </figure>
    </label>
  );
}

export default PatternCard;
