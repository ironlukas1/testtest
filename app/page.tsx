import Craft from "./_components/Craft";
import Footer from "./_components/Footer";
import Hero from "./_components/Hero";
import Marquee from "./_components/Marquee";
import Nav from "./_components/Nav";
import ProductGrid from "./_components/ProductGrid";
import Reviews from "./_components/Reviews";

export default function Page() {
  return (
    <div className="relative overflow-hidden">
      {/* Nav and hero share one element so the hue wash runs behind both. */}
      <div
        className="relative overflow-hidden"
        style={{ animation: "huewash 22s ease-in-out infinite" }}
      >
        <Nav />
        <Hero />
      </div>

      <Marquee />
      <ProductGrid />
      <Craft />
      <Reviews />
      <Footer />
    </div>
  );
}
