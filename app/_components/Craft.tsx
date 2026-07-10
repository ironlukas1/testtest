import ImageSlot from "./ImageSlot";

export default function Craft() {
  return (
    <section
      id="craft"
      className="relative my-20 overflow-hidden bg-teal px-12 py-24 text-cream"
    >
      <div
        aria-hidden="true"
        className="absolute -top-[60px] -right-[60px] size-[340px] rounded-full bg-oxblood opacity-50"
        style={{
          transform:
            "translate(calc(var(--mx,0)*-50px),calc(var(--my,0)*-50px))",
          animation: "swatchwash 18s ease-in-out infinite",
        }}
      />

      <div className="relative z-[3] mx-auto grid max-w-[1200px] grid-cols-[1.1fr_0.9fr] items-center gap-16">
        <div>
          <p className="m-0 mb-[22px] text-sm uppercase tracking-[4px] text-cream/65">
            The Craft
          </p>
          <h2 className="font-display m-0 mb-7 text-[clamp(34px,4.4vw,60px)] leading-[1.06] font-normal tracking-[-1px]">
            It started with one pair of needles I inherited.
          </h2>
          <p className="m-0 mb-5 text-[22px] leading-[1.55] text-cream/90">
            My grandma died, so I started knitting throw blankets.
          </p>
          <p className="m-0 text-[19px] leading-[1.6] text-cream/78">
            Now there’s a small pile of them, each one heavier than the last.
            They take weeks. They’re knit at the kitchen table, in the same four
            jewel tones she always kept in her basket — teal, emerald, oxblood,
            and a deep ink.
          </p>
        </div>

        <div
          className="relative"
          style={{
            transform:
              "translate(calc(var(--mx,0)*30px),calc(var(--my,0)*30px))",
          }}
        >
          <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-cream shadow-[0_30px_60px_rgba(0,0,0,0.4)]">
            <ImageSlot src="img/craft-1.png" alt="hands knitting" />
          </div>
          <div className="absolute -bottom-[28px] -left-[28px] size-[130px] overflow-hidden rounded-full border-[5px] border-teal bg-emerald shadow-[0_20px_40px_rgba(0,0,0,0.35)]">
            <ImageSlot src="img/craft-2.png" alt="yarn" />
          </div>
        </div>
      </div>
    </section>
  );
}
