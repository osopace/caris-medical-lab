"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Search, Clock, Eye, ArrowRight } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { blogPosts, blogCategories } from "@/data/blog";

export default function BlogPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  const filtered = blogPosts.filter((post) => {
    const matchSearch =
      search === "" ||
      post.title.toLowerCase().includes(search.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(search.toLowerCase());
    const matchCat =
      activeCategory === "all" ||
      post.categorySlug === activeCategory;
    return matchSearch && matchCat;
  });

  const featured = filtered[0] ?? blogPosts[0];
  const rest = filtered.filter((p) => p.slug !== featured.slug);

  return (
    <>
      {/* Hero */}
      <section
        className="pt-24.5 pb-14"
        style={{ background: "linear-gradient(140deg, #FFF5F5 0%, #FFEBEE 60%, #FFF8F8 100%)" }}
      >
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <Breadcrumb items={[{ label: "Blog" }]} />
          <AnimatedSection className="text-center">
            <span className="inline-block text-[#C62828] text-xs font-bold uppercase tracking-widest bg-white px-3 py-1.5 rounded-full shadow-sm border border-red-100 mb-4">
              Health Blog
            </span>
            <h1 className="text-4xl md:text-5xl font-black text-[#0A1628] mb-3">
              Health Insights & Articles
            </h1>
            <p className="text-lg text-slate-500 max-w-lg mx-auto">
              Your trusted source for health tips, medical updates and laboratory insights.
            </p>
          </AnimatedSection>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Main content */}
            <div className="lg:col-span-2">
              {/* Featured post */}
              <AnimatedSection className="mb-10">
                <Link href={`/blog/${featured.slug}`}>
                  <motion.article
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.2 }}
                    className="bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-[0_4px_30px_rgba(0,0,0,0.07)] hover:shadow-[0_8px_50px_rgba(0,0,0,0.12)] transition-shadow duration-300"
                  >
                    <div className="relative h-64 md:h-80">
                      <Image
                        src={featured.image}
                        alt={featured.title}
                        fill
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                      <span className="absolute top-4 left-4 bg-[#C62828] text-white text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full">
                        Featured
                      </span>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-3 text-xs text-slate-400 mb-3">
                        <span className="text-[#C62828] font-bold">{featured.category}</span>
                        <span className="flex items-center gap-1"><Clock size={11} />{featured.readTime}</span>
                        <span className="flex items-center gap-1"><Eye size={11} />{featured.views}</span>
                      </div>
                      <h2 className="text-2xl font-black text-[#0A1628] mb-2 hover:text-[#C62828] transition-colors leading-snug">
                        {featured.title}
                      </h2>
                      <p className="text-slate-500 text-sm leading-relaxed mb-4">{featured.excerpt}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <Image
                            src={featured.author.image}
                            alt={featured.author.name}
                            width={32}
                            height={32}
                            className="rounded-full"
                          />
                          <div>
                            <p className="text-xs font-bold text-[#0A1628]">{featured.author.name}</p>
                            <p className="text-[10px] text-slate-500">{featured.date}</p>
                          </div>
                        </div>
                        <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#C62828]">
                          Read more <ArrowRight size={14} />
                        </span>
                      </div>
                    </div>
                  </motion.article>
                </Link>
              </AnimatedSection>

              {/* Articles grid */}
              <h2 className="text-xl font-black text-[#0A1628] mb-5">Recent Articles</h2>
              {filtered.length === 0 ? (
                <p className="text-slate-500 text-center py-10">No articles found for your search.</p>
              ) : (
                <div className="grid sm:grid-cols-2 gap-5">
                  {rest.map((post, i) => (
                    <AnimatedSection key={post.slug} delay={i * 0.07}>
                      <motion.article
                        whileHover={{ y: -3 }}
                        transition={{ duration: 0.2 }}
                        className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-[0_2px_16px_rgba(0,0,0,0.06)] hover:border-transparent hover:shadow-[0_8px_40px_rgba(0,0,0,0.1)] transition-all duration-200 flex flex-col h-full"
                      >
                        <Link href={`/blog/${post.slug}`} className="block">
                          <div className="relative h-44">
                            <Image src={post.image} alt={post.title} fill className="object-cover" />
                            <span className="absolute top-3 left-3 bg-white text-[#C62828] text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-full">
                              {post.category}
                            </span>
                          </div>
                        </Link>
                        <div className="p-4 flex flex-col flex-1">
                          <div className="flex items-center gap-2 text-[10px] text-slate-400 mb-2">
                            <span className="flex items-center gap-0.5"><Clock size={10} />{post.readTime}</span>
                            <span>{post.date}</span>
                          </div>
                          <Link href={`/blog/${post.slug}`}>
                            <h3 className="text-[#0A1628] font-bold text-sm mb-2 hover:text-[#C62828] transition-colors line-clamp-2 leading-snug">
                              {post.title}
                            </h3>
                          </Link>
                          <p className="text-slate-500 text-xs flex-1 line-clamp-2 leading-relaxed mb-3">{post.excerpt}</p>
                          <Link href={`/blog/${post.slug}`} className="inline-flex items-center gap-1 text-xs font-semibold text-[#C62828]">
                            Read more <ArrowRight size={12} />
                          </Link>
                        </div>
                      </motion.article>
                    </AnimatedSection>
                  ))}
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Search */}
              <div className="relative">
                <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full border border-slate-200 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-[#C62828] focus:ring-2 focus:ring-[#C62828]/20 transition-colors"
                />
              </div>

              {/* Categories */}
              <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-card">
                <h3 className="font-bold text-[#0A1628] mb-4">Categories</h3>
                <ul className="space-y-2">
                  {blogCategories.map((cat) => (
                    <li key={cat.slug}>
                      <button
                        onClick={() => setActiveCategory(cat.slug)}
                        className={`w-full flex items-center justify-between p-2 rounded-lg text-sm transition-colors ${
                          activeCategory === cat.slug
                            ? "bg-red-50 text-[#C62828] font-semibold"
                            : "text-slate-600 hover:bg-slate-50"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-[#C62828] rounded-full" />
                          {cat.name}
                        </span>
                        <span className="text-xs bg-slate-100 px-2 py-0.5 rounded-full font-medium">
                          {cat.count}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Newsletter */}
              <div
                className="rounded-2xl p-5 text-white"
                style={{ background: "linear-gradient(135deg, #0A1628, #0F2137)" }}
              >
                <h3 className="font-bold mb-2">Stay Updated</h3>
                <p className="text-slate-300 text-sm mb-4">
                  Get health tips and lab insights delivered to your inbox.
                </p>
                <form onSubmit={(e) => e.preventDefault()} className="space-y-2">
                  <input
                    type="email"
                    placeholder="Your email"
                    className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-white/50 transition-colors"
                  />
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-lg text-sm font-semibold transition-opacity hover:opacity-90"
                    style={{ background: "#00C2A8" }}
                  >
                    Subscribe
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
