import type { Pattern } from "../data/patterns";

type PatternGraphicProps = {
  graphic: Pattern["graphic"];
};

// Small drawings of each pattern. The colors are always green and pink, and
// don't follow the user's palette. Hidden from screen readers, because the
// card's label already names the pattern.
function PatternGraphic({ graphic }: PatternGraphicProps) {
  return (
    <div
      aria-hidden="true"
      data-graphic={graphic}
      className="h-[42px] overflow-hidden rounded-md"
    >
      {graphic === "solid" && <div className="h-full bg-light-green" />}
      {graphic === "stripes" &&
        [0, 1, 2].map((pair) => (
          <div key={pair}>
            <div className="h-[7px] bg-light-green" />
            <div className="h-[7px] bg-pink" />
          </div>
        ))}
      {graphic === "border" && (
        <div className="h-full bg-pink p-[6px]">
          <div className="h-full bg-light-green" />
        </div>
      )}
    </div>
  );
}

export default PatternGraphic;
