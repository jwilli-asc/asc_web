import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import ScrollReveal from "@/components/interactive/ScrollReveal";
import Card from "@/components/ui/Card";
import { PROGRAMS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Programs | Austin STEM Center",
  description:
    "Discover hands-on STEM programs at the Austin STEM Center — field trips, summer camps, pre-apprenticeships, and professional development.",
};

export default function ProgramsPage() {
  return (
    <>
      <PageHero
        title="Our Programs"
        subtitle="Hands-on learning experiences for every age and stage"
      />

      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {PROGRAMS.map((program, i) => (
              <ScrollReveal key={program.id} delay={i * 0.1}>
                <Link href={program.href} className="block h-full">
                  <Card className="h-full">
                    <ImagePlaceholder
                      className="aspect-video w-full mb-6"
                      label={program.name}
                    />
                    <h3 className="text-xl md:text-2xl font-heading font-bold text-primary-dark mb-3">
                      {program.name}
                    </h3>
                    <p className="text-gray-600 leading-relaxed mb-4">
                      {program.description}
                    </p>
                    <span className="inline-flex items-center text-sm font-semibold text-secondary hover:text-accent transition-colors">
                      Read More →
                    </span>
                  </Card>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
