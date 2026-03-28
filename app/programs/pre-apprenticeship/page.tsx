import type { Metadata } from "next";
import ProgramPageLayout from "@/components/sections/ProgramPageLayout";
import ContactFormPlaceholder from "@/components/ui/ContactFormPlaceholder";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import ScrollReveal from "@/components/interactive/ScrollReveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { PROGRAM_PAGES } from "@/lib/constants";

const program = PROGRAM_PAGES.find((p) => p.id === "pre-apprenticeship")!;

export const metadata: Metadata = {
  title: "Pre-Apprentice Program | Austin STEM Center",
  description:
    "Career-ready pre-apprenticeship programs for high school students and young adults. Hands-on training in robotics, automation, and advanced manufacturing.",
};

export default function PreApprenticeshipPage() {
  return (
    <ProgramPageLayout program={program}>
      <section className="py-20 md:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading title="Interested in Scheduling an Experience with ASC?" />
          </ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            <ScrollReveal>
              <ImagePlaceholder className="aspect-[4/3] w-full" />
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <ContactFormPlaceholder
                topicOptions={[
                  "Fieldtrips",
                  "Interested Parent",
                  "Partnership",
                  "Pre-Apprenticeship Program",
                  "Professional Development",
                  "Summer Camps",
                  "Other (please leave notes below)",
                ]}
              />
            </ScrollReveal>
          </div>
        </div>
      </section>
    </ProgramPageLayout>
  );
}
