import { FACILITIES } from "@/lib/constants";
import Accordion from "@/components/ui/Accordion";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/interactive/ScrollReveal";

export default function FacilitiesGallery() {
  const items = FACILITIES.map((facility) => ({
    id: facility.id,
    title: facility.name,
    content: (
      <div>
        <p className="mb-4 text-gray-600 leading-relaxed">
          {facility.description}
        </p>
        <div className="grid grid-cols-2 gap-3">
          {facility.images.map((img, i) => (
            <div
              key={i}
              className="aspect-video rounded-lg bg-gradient-to-br from-primary-light/20 to-secondary/20 flex items-center justify-center text-primary/30 text-xs"
            >
              {facility.name} photo {i + 1}
            </div>
          ))}
        </div>
      </div>
    ),
  }));

  return (
    <section className="py-20 md:py-28 bg-cream px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <ScrollReveal>
          <SectionHeading
            title="Our Facilities"
            subtitle="Over 20,000 square feet of professional-grade workshops and labs designed for hands-on learning."
          />
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <Accordion items={items} />
        </ScrollReveal>
      </div>
    </section>
  );
}
