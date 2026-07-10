const TICKER =
  "  Knit slowly  •  Jewel tones only  •  One pair of hands  •  Heavy on purpose  •  Made at the kitchen table  • ";

export default function Marquee() {
  return (
    <div className="overflow-hidden border-y border-cream/12 bg-ink py-5 whitespace-nowrap text-cream">
      {/* Two copies, translated by half the track: the seam lands off-screen. */}
      <div
        className="font-display inline-flex text-[34px] will-change-transform"
        style={{ animation: "marquee 28s linear infinite" }}
      >
        <span className="inline-flex">{TICKER}</span>
        <span className="inline-flex" aria-hidden="true">
          {TICKER}
        </span>
      </div>
    </div>
  );
}
