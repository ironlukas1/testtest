import ImageSlot from "./ImageSlot";
import PointerParallax from "./PointerParallax";

export default function Hero() {
  return (
    <header className="relative flex min-h-[78vh] items-center px-12 pb-20">
      <PointerParallax />

      {/* Each bubble is two elements: the outer one parallaxes with the pointer,
          the inner one floats. A single element cannot do both — the keyframe's
          transform would overwrite the parallax translate. */}
      <div
        className="absolute top-[9%] right-[6%] z-[1]"
        style={{
          transform:
            "translate(calc(var(--mx,0)*-60px),calc(var(--my,0)*-60px))",
        }}
      >
        <div
          className="relative overflow-hidden bg-cream shadow-[0_30px_60px_rgba(0,0,0,0.35)]"
          style={{
            width: "calc(300px*var(--bs,1.35))",
            height: "calc(400px*var(--bs,1.35))",
            borderRadius: "calc(190px*var(--bs,1.35))",
            "--rot": "-8deg",
            animation: "floaty 9s ease-in-out infinite",
          }}
        >
          <ImageSlot src="img/hero-a.png" alt="folded blanket" />
        </div>
      </div>

      <div
        className="absolute right-[28%] bottom-[9%] z-[1]"
        style={{
          transform: "translate(calc(var(--mx,0)*90px),calc(var(--my,0)*90px))",
        }}
      >
        <div
          className="relative overflow-hidden bg-emerald shadow-[0_24px_44px_rgba(0,0,0,0.3)]"
          style={{
            width: "calc(240px*var(--bs,1.35))",
            height: "calc(240px*var(--bs,1.35))",
            borderRadius: "50%",
            "--rot": "6deg",
            animation: "floaty2 7s ease-in-out infinite",
          }}
        >
          <ImageSlot src="img/hero-b.png" alt="knit detail" />
        </div>
      </div>

      {/* The design file gives this circle both a parallax transform and a floaty
          animation on one element, so the animation wins and it only bobs. Kept as authored. */}
      <div
        aria-hidden="true"
        className="absolute top-[20%] right-[34%] z-[1] rounded-full bg-cream opacity-90"
        style={{
          width: "calc(110px*var(--bs,1.35))",
          height: "calc(110px*var(--bs,1.35))",
          transform:
            "translate(calc(var(--mx,0)*140px),calc(var(--my,0)*140px))",
          animation: "floaty 6s ease-in-out infinite",
        }}
      />

      <div
        className="absolute bottom-[20%] left-[6%] z-[1]"
        style={{
          transform: "translate(calc(var(--mx,0)*40px),calc(var(--my,0)*40px))",
        }}
      >
        <div
          className="size-[120px] text-cream/60"
          style={{ animation: "spin-slow 40s linear infinite" }}
        >
          <svg viewBox="0 0 100 100" width="120" height="120" aria-hidden="true">
            <circle
              cx="50"
              cy="50"
              r="47"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeDasharray="3 6"
            />
          </svg>
        </div>
      </div>

      <div className="relative z-[5] max-w-[820px] text-cream">
        <p className="m-0 mb-[22px] text-[15px] uppercase tracking-[4px] text-cream/70">
          Hand-knit throw blankets · one pair of hands
        </p>
        <h1 className="font-display m-0 text-[clamp(56px,8.2vw,132px)] leading-[0.92] font-normal tracking-[-2px]">
          Wrap up in
          <br />
          <em className="italic">something</em> made
          <br />
          out of missing her.
        </h1>
        <p className="mt-[34px] mb-0 max-w-[520px] text-[21px] leading-[1.5] text-cream/86">
          Chunky, heavy, and honest. Every blanket is knit slowly, in jewel tones
          deep enough to sink into on a grey afternoon.
        </p>
      </div>
    </header>
  );
}
