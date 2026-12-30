import type { Pattern } from "../data/patterns";

type PatternGraphicProps = {
  graphic: Pattern["graphic"];
  disabled: boolean;
};

// Small drawings of each pattern. The colors are always green and pink, or
// grays when disabled, and don't follow the user's palette. Hidden from screen
// readers, because the card's radio button already names the pattern.
function PatternGraphic({ graphic, disabled }: PatternGraphicProps) {
  const main = disabled ? "bg-disabled-main/75" : "bg-light-green";
  const accent = disabled ? "bg-disabled-accent/75" : "bg-pink";

  return (
    <div
      aria-hidden="true"
      data-graphic={graphic}
      className="h-[42px] overflow-hidden rounded-md"
    >
      {graphic === "solid" && <div className={`h-full ${main}`} />}
      {graphic === "stripes" &&
        [0, 1, 2].map((pair) => (
          <div key={pair}>
            <div className={`h-[7px] ${main}`} />
            <div className={`h-[7px] ${accent}`} />
          </div>
        ))}
      {graphic === "border" && (
        <div className={`h-full p-[6px] ${accent}`}>
          <div className={`h-full ${main}`} />
        </div>
      )}
    </div>
  );
}

export default PatternGraphic;
