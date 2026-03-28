import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import BlogPostCard from "@/components/ui/BlogPostCard";
import ScrollReveal from "@/components/interactive/ScrollReveal";
import { BLOG_POSTS } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Words and Actions | Austin STEM Center Blog",
  description:
    "Stories, updates, and insights from the Austin STEM Center — from field trips and camps to robotics competitions and community impact.",
};

export default function BlogPage() {
  const [featured, ...rest] = BLOG_POSTS;

  return (
    <>
      <PageHero
        title="Words and Actions"
        subtitle="Stories, updates, and insights from the Austin STEM Center"
      />

      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Featured Post */}
          <ScrollReveal>
            <BlogPostCard post={featured} featured />
          </ScrollReveal>

          {/* Post Grid */}
          {rest.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
              {rest.map((post, i) => (
                <ScrollReveal key={post.slug} delay={i * 0.1}>
                  <BlogPostCard post={post} />
                </ScrollReveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
