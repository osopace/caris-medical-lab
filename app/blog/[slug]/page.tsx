"use client";

import { notFound, useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

import { Clock, Eye, Calendar, ArrowRight } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { BookingCTA } from "@/components/ui/BookingCTA";
import { getPostBySlug, getRelatedPosts, blogCategories } from "@/data/blog";

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const post = getPostBySlug(slug);

  if (!post) notFound();

  const related = getRelatedPosts(slug, post.category);
  return (
    <>
      {/* Hero banner */}
      <section
        className="pt-[98px] pb-0 relative"
        style={{ background: "linear-gradient(140deg, #FFF5F5 0%, #FFEBEE 60%, #FFF8F8 100%)" }}
      >
        <div className="max-w-7xl mx-auto px-4 lg:px-6 pb-10">
          <Breadcrumb items={[{ href: "/blog", label: "Blog" }, { label: post.title }]} />

          <AnimatedSection className="max-w-3xl">
            <span className="inline-block text-[#C62828] text-xs font-bold uppercase tracking-widest bg-white px-3 py-1 rounded-full shadow-sm border border-red-100 mb-4">
              {post.category}
            </span>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-[#0A1628] leading-tight mb-5">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500">
              <div className="flex items-center gap-2">
                <Image
                  src={post.author.image}
                  alt={post.author.name}
                  width={36}
                  height={36}
                  className="rounded-full"
                />
                <div>
                  <span className="font-semibold text-[#1E293B] text-sm">{post.author.name}</span>
                  <span className="text-slate-400 text-xs block">{post.author.role}</span>
                </div>
              </div>
              <span className="flex items-center gap-1.5">
                <Calendar size={14} />
                {post.date}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock size={14} />
                {post.readTime}
              </span>
              <span className="flex items-center gap-1.5">
                <Eye size={14} />
                {post.views} views
              </span>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Article + sidebar */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Article content */}
            <article className="lg:col-span-2">
              <AnimatedSection>
                {/* Featured image */}
                <div className="rounded-2xl overflow-hidden mb-8 shadow-[0_4px_30px_rgba(0,0,0,0.1)]">
                  <Image
                    src={post.image}
                    alt={post.title}
                    width={800}
                    height={450}
                    className="w-full object-cover"
                    priority
                  />
                </div>

                {/* Content */}
                <div
                  className="article-content"
                  dangerouslySetInnerHTML={{ __html: post.content }}
                />

                {/* Tags */}
                {post.tags.length > 0 && (
                  <div className="mt-8 pt-6 border-t border-slate-100">
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-3">Tags</p>
                    <div className="flex flex-wrap gap-2">
                      {post.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 bg-red-50 text-[#C62828] text-xs font-medium rounded-full border border-red-100"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </AnimatedSection>
            </article>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Author card */}
              <div className="bg-[#F8FAFC] rounded-2xl p-5 border border-slate-100">
                <h3 className="font-bold text-[#0A1628] mb-4 text-sm uppercase tracking-widest">About the Author</h3>
                <div className="flex items-center gap-3 mb-3">
                  <Image
                    src={post.author.image}
                    alt={post.author.name}
                    width={52}
                    height={52}
                    className="rounded-full ring-2 ring-red-100"
                  />
                  <div>
                    <p className="font-bold text-[#0A1628] text-sm">{post.author.name}</p>
                    <p className="text-[#C62828] text-xs">{post.author.role}</p>
                  </div>
                </div>
                <p className="text-slate-500 text-xs leading-relaxed mb-4">{post.author.bio}</p>
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C62828] border border-[#C62828] px-3 py-1.5 rounded-lg hover:bg-red-50 transition-colors"
                >
                  View All Articles
                  <ArrowRight size={12} />
                </Link>
              </div>

              {/* Categories */}
              <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-card">
                <h3 className="font-bold text-[#0A1628] mb-4">Categories</h3>
                <ul className="space-y-1.5">
                  {blogCategories.slice(0, 6).map((cat) => (
                    <li key={cat.slug}>
                      <Link
                        href="/blog"
                        className="flex items-center justify-between p-2 rounded-lg text-sm text-slate-600 hover:bg-red-50 hover:text-[#C62828] transition-colors"
                      >
                        <span className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-[#C62828] rounded-full" />
                          {cat.name}
                        </span>
                        <span className="text-xs bg-slate-100 px-1.5 py-0.5 rounded-full">{cat.count}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Related articles */}
              {related.length > 0 && (
                <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-card">
                  <h3 className="font-bold text-[#0A1628] mb-4">Related Articles</h3>
                  <div className="space-y-4">
                    {related.map((rp) => (
                      <Link key={rp.slug} href={`/blog/${rp.slug}`} className="flex gap-3 group">
                        <div className="w-16 h-14 rounded-lg overflow-hidden flex-shrink-0">
                          <Image
                            src={rp.image}
                            alt={rp.title}
                            width={64}
                            height={56}
                            className="object-cover w-full h-full"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-bold text-[#0A1628] group-hover:text-[#C62828] transition-colors line-clamp-2 leading-snug mb-1">
                            {rp.title}
                          </p>
                          <p className="text-[10px] text-slate-400">{rp.date}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                  <Link href="/blog" className="inline-flex items-center gap-1 text-xs font-semibold text-[#C62828] mt-4">
                    View All Articles <ArrowRight size={12} />
                  </Link>
                </div>
              )}

              {/* CTA card */}
              <BookingCTA title="Need a Test?" subtitle="Book any of our tests quickly on WhatsApp." />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
