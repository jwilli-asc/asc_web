"use client";

import { motion } from "motion/react";
import Button from "@/components/ui/Button";

export default function CTABanner() {
  return (
    <section className="relative py-20 md:py-28 bg-gradient-to-r from-accent to-accent-dark overflow-hidden px-4 sm:px-6 lg:px-8">
      {/* Decorative circles */}
      <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-white/5" />
      <div className="absolute -bottom-10 -left-10 w-48 h-48 rounded-full bg-white/5" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative z-10 max-w-3xl mx-auto text-center"
      >
        <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-6">
          Ready to Explore STEM?
        </h2>
        <p className="text-white/80 text-lg md:text-xl mb-10">
          Whether you&apos;re a student, educator, or lifelong learner — your
          next adventure starts here.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button href="/programs" variant="gradient" className="!from-secondary !to-yellow-500 text-primary-dark">
            Browse Programs
          </Button>
          <Button href="/contact" variant="outline">
            Contact Us
          </Button>
        </div>
      </motion.div>
    </section>
  );
}
