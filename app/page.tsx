import { Hero } from "@/components/home/Hero";
import { ServicesSection } from "@/components/home/ServicesSection";
import { WhyChoose } from "@/components/home/WhyChoose";
import { HowItWorks } from "@/components/home/HowItWorks";
import { FeaturedTests } from "@/components/home/FeaturedTests";
import { Testimonials } from "@/components/home/Testimonials";
import { BlogPreview } from "@/components/home/BlogPreview";
import { CTABanner } from "@/components/home/CTABanner";

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesSection />
      <WhyChoose />
      <HowItWorks />
      <FeaturedTests />
      <Testimonials />
      <BlogPreview />
      <CTABanner />
    </>
  );
}
