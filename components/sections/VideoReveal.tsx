import ScrollReveal from "@/components/interactive/ScrollReveal";

export default function VideoReveal() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-2xl">
            <iframe
              src="https://player.vimeo.com/video/1147818209?autoplay=1&muted=1&background=1&loop=1"
              className="absolute inset-0 w-full h-full"
              allow="autoplay; fullscreen"
              allowFullScreen
              title="Austin STEM Center"
            />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
