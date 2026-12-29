import { stitchImageUrl, type Stitch } from "../data/stitches";

/** Mirrors the "Property 1" variant of the Figma stitch option component. */
type StitchCardState = "Selected" | "Unselected";

type StitchCardProps = {
  stitch: Stitch;
  state: StitchCardState;
  onSelect: (id: string) => void;
};

// The Selected variant has a 2px border instead of 1px, so its padding is 1px
// smaller. That keeps every card the same size and stops the grid shifting.
const cardStyles: Record<StitchCardState, string> = {
  Selected: "border-2 border-light-green bg-pink px-[6px] pt-[6px] pb-[9px]",
  Unselected: "border border-pink bg-cream px-[7px] pt-[7px] pb-[10px]",
};

// Each card is a radio option: one stitch can be chosen at a time, and
// clicking the chosen stitch again changes nothing.
function StitchCard({ stitch, state, onSelect }: StitchCardProps) {
  return (
    <label className="block cursor-pointer">
      <input
        type="radio"
        name="stitch"
        value={stitch.id}
        checked={state === "Selected"}
        onChange={() => onSelect(stitch.id)}
        aria-label={stitch.name}
        className="peer sr-only"
      />
      <figure
        data-state={state}
        className={`flex flex-col gap-[9px] rounded-[14px] outline-offset-2 outline-dark-green peer-focus-visible:outline-2 ${cardStyles[state]}`}
      >
        <img
          src={stitchImageUrl(stitch)}
          alt={stitch.name}
          width={168}
          height={92}
          className="h-[92px] w-full rounded-[9px] object-cover"
        />
        {/* Hidden from screen readers: the radio and photo already give the name. */}
        <figcaption
          aria-hidden="true"
          className="text-center text-[13px] leading-[1.45]"
        >
          {stitch.name}
        </figcaption>
      </figure>
    </label>
  );
}

export default StitchCard;
