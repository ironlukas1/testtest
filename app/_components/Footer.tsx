const LINKS = [
  { href: "#shop", label: "Blankets" },
  { href: "#craft", label: "The Craft" },
  { href: "#reviews", label: "Reviews" },
];

export default function Footer() {
  return (
    <footer className="flex flex-wrap items-end justify-between gap-8 bg-ink px-12 py-16 text-cream/75">
      <div>
        <div className="font-display text-[44px] leading-none text-cream">
          Knitters
        </div>
        <p className="mt-3.5 mb-0 max-w-[340px] text-[17px]">
          Made slowly, in a kitchen, out of good yarn and stubbornness.
        </p>
      </div>

      <div className="flex gap-11 text-base uppercase tracking-[1px]">
        {LINKS.map((link) => (
          <a key={link.href} href={link.href} className="text-cream/75">
            {link.label}
          </a>
        ))}
      </div>
    </footer>
  );
}
