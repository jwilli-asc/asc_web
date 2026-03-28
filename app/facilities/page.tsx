import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import ScrollReveal from "@/components/interactive/ScrollReveal";
import { FACILITY_DETAILS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Facilities | Austin STEM Center",
  description:
    "Explore the Austin STEM Center's 20,000+ sq ft of professional-grade workshops — from a FIRST Robotics arena to fabrication labs, makerspaces, and more.",
};

export default function FacilitiesPage() {
  return (
    <>
      <PageHero
        title="Our Facilities"
        subtitle="Over 20,000 sq ft of professional-grade workshops and learning spaces"
      />

      {FACILITY_DETAILS.map((facility, i) => {
        const reversed = i % 2 !== 0;
        return (
          <section
            key={facility.id}
            className={`py-20 md:py-28 ${i % 2 === 0 ? "bg-white" : "bg-cream"}`}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div
                className={`grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center ${
                  reversed ? "lg:direction-rtl" : ""
                }`}
              >
                <ScrollReveal className={reversed ? "lg:order-2" : ""}>
                  <ImagePlaceholder
                    className="aspect-[4/3] w-full"
                    label={facility.name}
                  />
                </ScrollReveal>
                <ScrollReveal
                  delay={0.1}
                  className={reversed ? "lg:order-1" : ""}
                >
                  <h2 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-primary-dark mb-6">
                    {facility.name}
                  </h2>
                  {facility.description.map((paragraph, j) => (
                    <p
                      key={j}
                      className="text-gray-600 text-lg leading-relaxed mb-4 last:mb-0"
                    >
                      {paragraph}
                    </p>
                  ))}
                </ScrollReveal>
              </div>
            </div>
          </section>
        );
      })}
    </>
  );
}
