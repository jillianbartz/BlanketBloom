import { stitchImageUrl, type Stitch } from "../data/stitches";

type StitchCardProps = {
  stitch: Stitch;
};

// Display-only card in the unselected style from Figma. Selecting a stitch is
// a later story.
function StitchCard({ stitch }: StitchCardProps) {
  return (
    <figure className="flex flex-col gap-[9px] rounded-[14px] border border-pink bg-cream px-[7px] pt-[7px] pb-[10px]">
      <img
        src={stitchImageUrl(stitch)}
        alt={stitch.name}
        width={168}
        height={92}
        loading="eager"
        className="h-[92px] w-full rounded-[9px] object-cover"
      />
      <figcaption className="text-center text-[13px] leading-[1.45]">
        {stitch.name}
      </figcaption>
    </figure>
  );
}

export default StitchCard;
