import { HeroBanner } from "@/components/homepage/hero-banner";
import { CategoryCarousel } from "@/components/homepage/category-carousel";
import { FeaturedCollection } from "@/components/homepage/featured-collection";
import { NewArrivals } from "@/components/homepage/new-arrivals";
import { EverydayEssentials } from "@/components/homepage/everyday-essentials";
import { CuratedCollections } from "@/components/homepage/curated-collections";
import { BestSellers } from "@/components/homepage/best-sellers";
import { DealsOfTheDay } from "@/components/homepage/deals-of-the-day";
import { CustomerReviews } from "@/components/homepage/customer-reviews";
import { AboutSection } from "@/components/homepage/about-section";
import { Newsletter } from "@/components/homepage/newsletter";

export default function HomePage() {
  return (
    <>
      <HeroBanner />
      <CategoryCarousel />
      <FeaturedCollection />
      <NewArrivals />
      <EverydayEssentials />
      <CuratedCollections />
      <BestSellers />
      <DealsOfTheDay />
      <CustomerReviews />
      <AboutSection />
      <Newsletter />
    </>
  );
}
