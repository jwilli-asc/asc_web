import PageHero from "@/components/ui/PageHero";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import ScrollReveal from "@/components/interactive/ScrollReveal";
import type { ProgramPageContent } from "@/lib/types";

interface ProgramPageLayoutProps {
  program: ProgramPageContent;
  children?: React.ReactNode;
}

export default function ProgramPageLayout({
  program,
  children,
}: ProgramPageLayoutProps) {
  return (
    <>
      <PageHero title={program.name} />

      {/* About This Program */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <ScrollReveal>
              <ImagePlaceholder className="aspect-[4/3] w-full" />
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-primary-dark mb-6">
                About This Program
              </h2>
              {program.aboutText.map((paragraph, i) => (
                <p
                  key={i}
                  className="text-gray-600 text-lg leading-relaxed mb-4 last:mb-0"
                >
                  {paragraph}
                </p>
              ))}
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* What Participants Experience */}
      <section className="py-20 md:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <ScrollReveal>
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-primary-dark mb-6">
                {program.experienceHeading}
              </h2>
              <ul className="space-y-4">
                {program.experienceItems.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="mt-1.5 w-2 h-2 rounded-full bg-secondary shrink-0" />
                    <span className="text-gray-600 text-lg leading-relaxed">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <ImagePlaceholder className="aspect-[4/3] w-full" />
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Why ASC */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <ScrollReveal>
              <ImagePlaceholder className="aspect-[4/3] w-full" />
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-primary-dark mb-6">
                Why ASC
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                {program.whyText}
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Extra CTAs or Contact Form */}
      {children}
    </>
  );
}
