import type { Metadata } from "next";
import ProgramPageLayout from "@/components/sections/ProgramPageLayout";
import Button from "@/components/ui/Button";
import ScrollReveal from "@/components/interactive/ScrollReveal";
import { PROGRAM_PAGES } from "@/lib/constants";

const program = PROGRAM_PAGES.find((p) => p.id === "summer-camps")!;

export const metadata: Metadata = {
  title: "Summer Camps | Austin STEM Center",
  description:
    "Multi-day immersive STEM summer camps for students of all ages. Project-based learning with real tools in real labs at the Austin STEM Center.",
};

export default function SummerCampsPage() {
  return (
    <ProgramPageLayout program={program}>
      <section className="py-20 md:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {program.extraCta?.map((cta) => (
                <Button key={cta.label} href={cta.href} variant="gradient">
                  {cta.label}
                </Button>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>
    </ProgramPageLayout>
  );
}
