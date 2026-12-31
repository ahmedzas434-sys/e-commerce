import Reveal from "@/shared/components/motion/Reveal";
import CategoryGrid from "../components/CategoryGrid";
import FeatureCards from "../components/FeatureCards";
import FeaturedProducts from "../components/FeaturedProducts";
import HeroSlider from "../components/HeroSlider";
import Newsletter from "../components/Newsletter";
import PromoBanners from "../components/PromoBanners";

export default function HomeScreen() {
  return (
    <main>
      <h1 className="sr-only">FreshCart online store</h1>
      <HeroSlider />
      <div className="bg-soft py-8">
        <Reveal>
          <FeatureCards />
        </Reveal>
      </div>
      {/* These three move their own parts, so they don't move as a whole. */}
      <CategoryGrid />
      <PromoBanners />
      <FeaturedProducts />
      <Reveal>
        <Newsletter />
      </Reveal>
    </main>
  );
}
