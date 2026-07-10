import { products } from "@/lib/products";
import ImageSlot from "./ImageSlot";

export default function ProductGrid() {
  return (
    <section id="shop" className="bg-cream px-12 pt-24 pb-10">
      <div className="mb-[52px] flex flex-wrap items-end justify-between gap-6">
        <h2 className="font-display m-0 text-[clamp(40px,5vw,74px)] leading-none font-normal tracking-[-1px] text-ink">
          The Blankets
        </h2>
        <p className="m-0 max-w-[360px] text-lg text-body/70">
          Six weights, six moods. Hover to meet each one.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-[30px]">
        {products.map((product) => (
          <div key={product.id} className="group relative">
            <div
              className="relative aspect-[4/5] overflow-hidden rounded-md shadow-[0_18px_40px_rgba(23,17,15,0.14)]"
              style={{ backgroundColor: product.swatch }}
            >
              <ImageSlot src={product.image} alt={product.imageAlt} />

              {/* The design file drove this from JS hover state; CSS reaches the same
                  end without shipping the section to the client. */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100"
                style={{ transition: "opacity .45s ease" }}
              >
                <div
                  className="absolute inset-x-0 bottom-0 px-6 py-[26px] text-cream"
                  style={{
                    background:
                      "linear-gradient(to top,rgba(23,17,15,.92),rgba(23,17,15,0))",
                  }}
                >
                  <p className="m-0 text-[15px] uppercase tracking-[1px] text-cream/75">
                    {product.material}
                  </p>
                  <p className="mt-1.5 mb-0 text-[17px] leading-[1.4]">
                    {product.blurb}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-baseline justify-between">
              <div>
                <h3 className="font-display m-0 text-[27px] font-normal text-ink">
                  {product.name}
                </h3>
                <p className="mt-0.5 mb-0 text-base text-body/60">
                  {product.color}
                </p>
              </div>
              <span className="font-display text-2xl text-oxblood">
                {product.price}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
