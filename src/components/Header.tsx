import floralCornerLeft from "../../assets/floral-corner-left.svg";
import floralCornerRight from "../../assets/floral-corner-right.svg";

// The flowers sit 28px left/right of the header and 20px above it, which puts
// them 36px from the page edge and 28px from the top, as in the Figma frame.
function Header() {
  return (
    <header className="relative flex flex-col items-center gap-3 border-b border-pink pb-8 text-center leading-[1.45]">
      <img
        src={floralCornerLeft}
        alt=""
        aria-hidden="true"
        width={180}
        height={140}
        className="absolute top-[-20px] left-[-28px]"
      />
      <img
        src={floralCornerRight}
        alt=""
        aria-hidden="true"
        width={180}
        height={140}
        className="absolute top-[-20px] right-[-28px]"
      />
      <h1 className="relative font-display text-[59px] font-normal">
        Blanket Bloom
      </h1>
      <p className="relative text-base">
        Where your next crochet project blooms
      </p>
    </header>
  );
}

export default Header;
