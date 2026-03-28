"use client";

import { motion } from "motion/react";
import { Calendar, UserCircle } from "lucide-react";
import ImagePlaceholder from "./ImagePlaceholder";
import type { BlogPost } from "@/lib/types";

interface BlogPostCardProps {
  post: BlogPost;
  featured?: boolean;
}

export default function BlogPostCard({
  post,
  featured = false,
}: BlogPostCardProps) {
  return (
    <motion.article
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden"
    >
      <ImagePlaceholder
        className={featured ? "aspect-[2/1]" : "aspect-video"}
        label="Blog Image"
      />
      <div className="p-6 md:p-8">
        <h3
          className={`font-heading font-bold text-primary-dark leading-tight mb-3 ${
            featured ? "text-2xl md:text-3xl" : "text-xl md:text-2xl"
          }`}
        >
          {post.title}
        </h3>
        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-4">
          <span className="flex items-center gap-1.5">
            <UserCircle className="w-4 h-4" />
            {post.author}
          </span>
          <span className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4" />
            {post.date}
          </span>
        </div>
        <p className="text-gray-600 leading-relaxed">{post.excerpt}</p>
      </div>
    </motion.article>
  );
}
