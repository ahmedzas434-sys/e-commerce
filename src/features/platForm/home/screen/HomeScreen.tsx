import CategoryGrid from "../components/CategoryGrid";
import FadeIn from "../components/FadeIn";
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
        <FadeIn>
          <FeatureCards />
        </FadeIn>
      </div>
      <FadeIn>
        <CategoryGrid />
      </FadeIn>
      <FadeIn>
        <PromoBanners />
      </FadeIn>
      <FadeIn>
        <FeaturedProducts />
      </FadeIn>
      <FadeIn>
        <Newsletter />
      </FadeIn>
    </main>
  );
}
