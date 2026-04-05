import CareerChargePromo from "@/components/screens/careerChargePromo";
import FeaturedGroups from "@/components/screens/featuredGroup";
import AISolutions from "@/components/screens/landing/ai-solutions";
import HeroSectionBanner from "@/components/screens/landing/new-herosection";
import SearchEngineHero from "@/components/screens/landing/search-engine-hero";
import TestimonialSection from "@/components/testimonial-swap";

const testimonialData = [
  {
    quote:
      "This training demystified AI for me and provided immediately applicable strategies for my research process. It's an invaluable resource for any researcher looking to work smarter and stay current.",
    name: "Cosmas Masega Ongesa",
    organization_affiliation: "University of Nairobi",
    position: "Researcher/Lecturer",
    image: "/testimonials/cosmas.jpg",
    duration: 7000,
  },
  {
    quote:
      "Thank you for providing me the opportunity as the training sessions were really fruitful for my capacity enhancement.",
    name: "Shyam Krishna Adhikari",
    organization_affiliation: "Tribhuvan University / Ncell Axiata Limited",
    position: "Engineer",
    image: "/testimonials/shaym.jpg",
    duration: 6500,
  },
];

export default function Home() {
  return (
    <>
      <SearchEngineHero />
      <HeroSectionBanner />
      <AISolutions />
      <FeaturedGroups domain_type="community" group_type="circle" />
      <TestimonialSection testimonials={testimonialData} />
      <CareerChargePromo />
    </>
  );
}
