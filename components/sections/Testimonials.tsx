import { TESTIMONIALS } from "@/lib/constants";
import Carousel from "@/components/ui/Carousel";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/interactive/ScrollReveal";
import { Quote } from "lucide-react";

export default function Testimonials() {
  return (
    <section className="py-20 md:py-28 bg-primary-dark px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <ScrollReveal>
          <SectionHeading
            title="What People Say"
            subtitle="Hear from students, parents, and educators who've experienced the Austin STEM Center."
            light
          />
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <Carousel>
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="text-center px-4">
                <Quote className="w-10 h-10 text-secondary mx-auto mb-6 opacity-60" />
                <blockquote className="text-xl md:text-2xl text-white leading-relaxed mb-6 italic">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <div>
                  <p className="text-white font-semibold">{t.name}</p>
                  <p className="text-white/60 text-sm">{t.role}</p>
                </div>
              </div>
            ))}
          </Carousel>
        </ScrollReveal>
      </div>
    </section>
  );
}
