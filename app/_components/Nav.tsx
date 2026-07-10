const LINKS = [
  { href: "#shop", label: "Blankets" },
  { href: "#craft", label: "The Craft" },
  { href: "#reviews", label: "Word of Mouth" },
];

export default function Nav() {
  return (
    <nav className="relative z-20 flex items-center justify-between px-12 py-[26px]">
      <div className="flex items-baseline gap-3">
        <span className="font-display text-[30px] tracking-[-0.5px] text-cream">
          Knitters
        </span>
        <span className="text-xs uppercase tracking-[3px] text-cream/55">
          est. by grief &amp; yarn
        </span>
      </div>

      <div className="flex gap-[34px] text-base uppercase tracking-[1px]">
        {LINKS.map((link) => (
          <a key={link.href} href={link.href} className="text-cream/85">
            {link.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
