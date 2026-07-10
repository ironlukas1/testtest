import fs from "node:fs";
import path from "node:path";

type ImageSlotProps = {
  /** Path under public/, without a leading slash, e.g. "img/p1.png". */
  src: string;
  alt: string;
};

/**
 * Renders a photograph if it has been placed under public/, and nothing if it
 * has not. Every caller paints a swatch colour on the containing element, so an
 * absent photograph degrades to a flat jewel tone rather than a broken image.
 *
 * The existence check runs where the component renders. Under `next build` that
 * is build time, so photographs added afterwards need a rebuild to appear.
 */
export default function ImageSlot({ src, alt }: ImageSlotProps) {
  if (!fs.existsSync(path.join(process.cwd(), "public", src))) return null;

  return (
    // eslint-disable-next-line @next/next/no-img-element -- fixed-size local art; skips the optimiser and its sharp dependency
    <img src={`/${src}`} alt={alt} className="h-full w-full object-cover" />
  );
}
