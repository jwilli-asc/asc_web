import Hero from "@/components/sections/Hero";
import VideoReveal from "@/components/sections/VideoReveal";
import MissionSplit from "@/components/sections/MissionSplit";
import ProgramsShowcase from "@/components/sections/ProgramsShowcase";
import FacilitiesGallery from "@/components/sections/FacilitiesGallery";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import CTABanner from "@/components/sections/CTABanner";

export default function Home() {
  return (
    <>
      <Hero />
      <VideoReveal />
      <MissionSplit />
      <ProgramsShowcase />
      <FacilitiesGallery />
      <Testimonials />
      <FAQ />
      <CTABanner />
    </>
  );
}
