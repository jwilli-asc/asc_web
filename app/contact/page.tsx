import type { Metadata } from "next";
import { MapPin, Phone, Mail } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import ImagePlaceholder from "@/components/ui/ImagePlaceholder";
import ContactFormPlaceholder from "@/components/ui/ContactFormPlaceholder";
import ScrollReveal from "@/components/interactive/ScrollReveal";
import { CONTACT_INFO } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact Us | Austin STEM Center",
  description:
    "Get in touch with the Austin STEM Center. Inquire about programs, partnerships, field trips, and more.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact Us"
        subtitle="We'd love to hear from you"
      />

      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Contact Info */}
            <ScrollReveal>
              <div className="space-y-8">
                <div>
                  <h2 className="text-2xl md:text-3xl font-heading font-bold text-primary-dark mb-6">
                    Get in Touch
                  </h2>
                  <p className="text-gray-600 text-lg leading-relaxed mb-8">
                    Whether you&apos;re interested in programs, partnerships, or
                    just want to learn more about what we do, we&apos;re here to
                    help.
                  </p>
                </div>

                <ul className="space-y-5">
                  <li className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5 text-secondary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-primary-dark mb-1">
                        Address
                      </h3>
                      <a
                        href={CONTACT_INFO.addressUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-600 hover:text-primary transition-colors"
                      >
                        {CONTACT_INFO.address}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5 text-secondary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-primary-dark mb-1">
                        Phone
                      </h3>
                      <a
                        href={`tel:${CONTACT_INFO.phone}`}
                        className="text-gray-600 hover:text-primary transition-colors"
                      >
                        {CONTACT_INFO.phone}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5 text-secondary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-primary-dark mb-1">
                        Email
                      </h3>
                      <a
                        href={`mailto:${CONTACT_INFO.email}`}
                        className="text-gray-600 hover:text-primary transition-colors"
                      >
                        {CONTACT_INFO.email}
                      </a>
                    </div>
                  </li>
                </ul>

                {/* Map Placeholder */}
                <ImagePlaceholder
                  className="aspect-video w-full"
                  label="Map"
                />
              </div>
            </ScrollReveal>

            {/* Contact Form */}
            <ScrollReveal delay={0.1}>
              <div className="bg-gray-50 rounded-2xl p-6 md:p-8">
                <h2 className="text-2xl md:text-3xl font-heading font-bold text-primary-dark mb-6">
                  Send Us a Message
                </h2>
                <ContactFormPlaceholder />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}
