import StoreLayout from '@/components/layout/StoreLayout';
import HeroSection from '@/components/home/HeroSection';
import MarqueeStrip from '@/components/home/MarqueeStrip';
import CategorySection from '@/components/home/CategorySection';
import WhyUs from '@/components/home/WhyUs';
import FeaturedProducts from '@/components/home/FeaturedProducts';
import CTASection from '@/components/home/CTASection';

export default function HomePage() {
  return (
    <StoreLayout>
      <HeroSection />
      <MarqueeStrip />
      <WhyUs />
      <CategorySection />
      <FeaturedProducts />
      <CTASection />
    </StoreLayout>
  );
}
