import { FAQS } from "@/lib/constants";
import Accordion from "@/components/ui/Accordion";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/interactive/ScrollReveal";

export default function FAQ() {
  const items = FAQS.map((faq, i) => ({
    id: `faq-${i}`,
    title: faq.question,
    content: <p>{faq.answer}</p>,
  }));

  return (
    <section className="py-20 md:py-28 bg-white px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <ScrollReveal>
          <SectionHeading
            title="Frequently Asked Questions"
            subtitle="Everything you need to know about visiting and participating."
          />
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <Accordion items={items} />
        </ScrollReveal>
      </div>
    </section>
  );
}
