import ScrollReveal from "@/components/interactive/ScrollReveal";

const blocks = [
  {
    title: "Our Mission",
    text: "The Austin STEM Center exists to make hands-on STEM education accessible to everyone. We believe that real learning happens when you build, experiment, and create — not just read about it.",
  },
  {
    title: "What Makes Us Unique",
    text: "With over 20,000 sq ft of professional-grade workshops — from a FIRST Robotics arena to a commercial teaching kitchen — we offer facilities that most schools and organizations simply can't. Our programs bridge the gap between classroom theory and real-world application.",
  },
  {
    title: "Who We Serve",
    text: "Students ages 8-18, career changers, educators, and community members. Whether you're a 5th grader building your first robot or an adult earning a manufacturing certification, there's a place for you here.",
  },
  {
    title: "Our Impact",
    text: "Thousands of students inspired. Hundreds of certifications earned. Dozens of career paths launched. We measure success not just in numbers, but in the curiosity we spark and the confidence we build.",
  },
];

export default function MissionSplit() {
  return (
    <section className="relative bg-cream">
      <div className="max-w-7xl mx-auto lg:grid lg:grid-cols-2 lg:gap-0">
        {/* Sticky left */}
        <div className="lg:sticky lg:top-0 lg:h-screen flex flex-col justify-center p-8 md:p-12 lg:p-16">
          <ScrollReveal>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-primary-dark mb-6 leading-tight">
              Building the Future of{" "}
              <span className="text-secondary">STEM Education</span>
            </h2>
            <p className="text-gray-500 text-lg">
              Scroll to discover what drives everything we do.
            </p>
          </ScrollReveal>
          <div className="mt-8 w-full aspect-video rounded-2xl bg-gradient-to-br from-primary-light/20 to-secondary/20 flex items-center justify-center text-primary/30 text-sm">
            Facility photo placeholder
          </div>
        </div>

        {/* Scrolling right */}
        <div className="p-8 md:p-12 lg:p-16 space-y-16 lg:space-y-24">
          {blocks.map((block, i) => (
            <ScrollReveal key={block.title} delay={i * 0.1}>
              <div className="lg:min-h-[50vh] flex flex-col justify-center">
                <span className="text-secondary font-bold text-sm uppercase tracking-wider mb-2">
                  0{i + 1}
                </span>
                <h3 className="text-2xl md:text-3xl font-bold text-primary-dark mb-4">
                  {block.title}
                </h3>
                <p className="text-gray-600 text-lg leading-relaxed">
                  {block.text}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
