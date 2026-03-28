"use client";

import { Bus, Sun, Wrench, GraduationCap } from "lucide-react";
import { PROGRAMS } from "@/lib/constants";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/interactive/ScrollReveal";
import EyesSVG from "@/components/interactive/EyesSVG";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Bus,
  Sun,
  Wrench,
  GraduationCap,
};

export default function ProgramsShowcase() {
  const leftPrograms = [PROGRAMS[0], PROGRAMS[2]];
  const rightPrograms = [PROGRAMS[1], PROGRAMS[3]];

  const renderCard = (program: (typeof PROGRAMS)[number], delay: number) => {
    const Icon = iconMap[program.icon];
    return (
      <ScrollReveal key={program.id} delay={delay}>
        <Card className="h-full flex flex-col">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-light to-primary flex items-center justify-center mb-4">
            {Icon && <Icon className="w-6 h-6 text-white" />}
          </div>
          <h3 className="text-xl font-bold text-primary-dark mb-3">
            {program.name}
          </h3>
          <p className="text-gray-600 mb-6 flex-1">
            {program.description}
          </p>
          <Button href={program.href} variant="gradient" className="self-start">
            Explore More
          </Button>
        </Card>
      </ScrollReveal>
    );
  };

  return (
    <section className="py-20 md:py-28 bg-gray-50 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <SectionHeading
            title="Our Programs"
            subtitle="From school field trips to professional certifications — discover the program that's right for you."
          />
        </ScrollReveal>

        {/* Mobile: stacked cards */}
        <div className="grid grid-cols-1 gap-6 md:hidden">
          {PROGRAMS.map((program, i) => renderCard(program, i * 0.15))}
        </div>

        {/* Desktop: 3-column grid with EyesSVG in center */}
        <div className="hidden md:grid md:grid-cols-3 gap-6 lg:gap-8">
          <div className="space-y-6 lg:space-y-8">
            {leftPrograms.map((program, i) => renderCard(program, i * 0.15))}
          </div>

          <div className="flex items-center justify-center row-span-2">
            <EyesSVG />
          </div>

          <div className="space-y-6 lg:space-y-8">
            {rightPrograms.map((program, i) => renderCard(program, i * 0.15 + 0.1))}
          </div>
        </div>
      </div>
    </section>
  );
}
