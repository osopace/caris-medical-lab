"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Clock, Eye } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { blogPosts } from "@/data/blog";

export function BlogPreview() {
  const posts = blogPosts.slice(0, 3);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <SectionHeader
          tag="Latest Articles"
          title="Latest Health Insights"
          subtitle="Read expert health tips and laboratory insights from our medical team."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.map((post, i) => (
            <AnimatedSection key={post.slug} delay={i * 0.1}>
              <motion.article
                whileHover={{ y: -4, boxShadow: "0 16px 48px rgba(0,0,0,0.1)" }}
                transition={{ duration: 0.2 }}
                className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-[0_2px_16px_rgba(0,0,0,0.06)] hover:border-transparent transition-all duration-200 h-full flex flex-col"
              >
                <Link href={`/blog/${post.slug}`} className="block">
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      className="object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                    <span className="absolute top-3 left-3 bg-white text-[#C62828] text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full shadow-sm">
                      {post.category}
                    </span>
                  </div>
                </Link>

                <div className="p-5 flex flex-col flex-1">
                  <div className="flex items-center gap-3 text-xs text-slate-400 mb-3">
                    <span className="flex items-center gap-1">
                      <Clock size={11} />
                      {post.readTime}
                    </span>
                    <span className="flex items-center gap-1">
                      <Eye size={11} />
                      {post.views} views
                    </span>
                    <span>{post.date}</span>
                  </div>

                  <Link href={`/blog/${post.slug}`}>
                    <h3 className="text-[#0A1628] font-bold text-base leading-snug mb-2 hover:text-[#C62828] transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                  </Link>

                  <p className="text-slate-500 text-sm leading-relaxed flex-1 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>

                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C62828] hover:gap-3 transition-all duration-200 group"
                  >
                    Read more
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </motion.article>
            </AnimatedSection>
          ))}
        </div>

        <AnimatedSection delay={0.3} className="text-center mt-10">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border-2 border-[#C62828] text-[#C62828] font-semibold text-sm hover:bg-red-50 transition-colors duration-200"
          >
            View All Articles
            <ArrowRight size={16} />
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
}
