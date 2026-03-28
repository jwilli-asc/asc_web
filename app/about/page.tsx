import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import TeamMemberCard from "@/components/ui/TeamMemberCard";
import ScrollReveal from "@/components/interactive/ScrollReveal";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { ABOUT_CONTENT, ABOUT_TEAM_INTRO, TEAM_MEMBERS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About Us | Austin STEM Center",
  description:
    "Learn about the Austin STEM Center — a nonprofit innovation hub making hands-on STEM education accessible to everyone in Austin, Texas.",
};

export default function AboutPage() {
  const leadMembers = TEAM_MEMBERS.slice(0, -1);
  const lastMember = TEAM_MEMBERS[TEAM_MEMBERS.length - 1];

  return (
    <>
      <PageHero
        title="About Us"
        subtitle="A nonprofit innovation hub where learning comes to life"
      />

      {/* Mission Statement */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="space-y-6">
              {ABOUT_CONTENT.map((paragraph, i) => (
                <p
                  key={i}
                  className="text-gray-600 text-lg leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="mt-8 flex justify-center">
              <Button href="/contact" variant="gradient">
                Donate Here
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="py-20 md:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <ScrollReveal>
              <ImagePlaceholder className="aspect-[4/3] w-full" />
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <ImagePlaceholder className="aspect-[4/3] w-full" />
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <ImagePlaceholder className="aspect-[4/3] w-full" />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <SectionHeading title="Our Team" />
            <p className="text-gray-600 text-lg leading-relaxed max-w-4xl mx-auto text-center mb-12">
              {ABOUT_TEAM_INTRO}
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {leadMembers.map((member, i) => (
              <ScrollReveal key={member.name} delay={i * 0.05}>
                <TeamMemberCard member={member} />
              </ScrollReveal>
            ))}
          </div>

          {lastMember && (
            <div className="mt-4 flex justify-center">
              <ScrollReveal delay={0.4}>
                <TeamMemberCard member={lastMember} />
              </ScrollReveal>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
