"use client";
import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Calendar, Clock, Search, Sparkles } from "lucide-react";

export default function BlogIndexClient({ posts, categories }) {
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [query, setQuery] = useState("");

  const filteredPosts = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCat =
        activeCategory === "ALL" || post.category === activeCategory;
      if (!matchesCat) return false;
      if (!trimmed) return true;
      return (
        post.title.toLowerCase().includes(trimmed) ||
        post.cardTitle.toLowerCase().includes(trimmed) ||
        post.snippet.toLowerCase().includes(trimmed) ||
        post.category.toLowerCase().includes(trimmed)
      );
    });
  }, [posts, activeCategory, query]);

  const featured = posts.find((p) => p.featured) || posts[0];

  return (
    <div className="space-y-10">
      {/* Featured Guide Banner */}
      {featured && activeCategory === "ALL" && !query.trim() && (
        <section
          aria-label="Featured guide"
          className="bg-white border-4 border-black shadow-[8px_8px_0px_#000] grid grid-cols-1 md:grid-cols-12 overflow-hidden"
        >
          <div className="md:col-span-5 relative min-h-[240px] md:min-h-[300px] border-b-4 md:border-b-0 md:border-r-4 border-black bg-[#FFFDF0]">
            <Image
              src={featured.image}
              alt={featured.imageAlt}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 42vw"
              className="object-cover"
            />
            <span className="absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-1 bg-[#FACC15] text-black font-bungee text-[11px] uppercase border-2 border-black shadow-[2px_2px_0px_#000] rotate-[-2deg]">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>FEATURED GUIDE</span>
            </span>
          </div>

          <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-4 bg-[#FFFBEB]">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2 text-xs font-black uppercase">
                <span className={`px-2.5 py-0.5 border-2 border-black shadow-[2px_2px_0px_#000] ${featured.tagColor}`}>
                  {featured.category}
                </span>
                <span className="inline-flex items-center gap-1 text-black/70 font-space font-bold normal-case">
                  <Clock className="w-3.5 h-3.5 text-[#EF4444]" aria-hidden="true" />
                  {featured.readingTime}
                </span>
                <span className="inline-flex items-center gap-1 text-black/70 font-space font-bold normal-case">
                  <Calendar className="w-3.5 h-3.5 text-[#F97316]" aria-hidden="true" />
                  Updated {featured.updatedLabel}
                </span>
              </div>
              <h2 className="font-bungee text-2xl sm:text-3xl text-black leading-tight">
                <Link href={featured.href} className="hover:text-[#EF4444] transition-colors">
                  {featured.title}
                </Link>
              </h2>
              <p className="font-space text-sm sm:text-base font-medium text-black/80 leading-relaxed">
                {featured.snippet}
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t-2 border-black/15">
              <span className="font-space text-xs font-bold text-black/70">
                By <strong className="text-black">{featured.author}</strong>
              </span>
              <Link
                href={featured.href}
                className="brutal-btn brutal-btn-red px-5 py-2.5 font-bungee text-xs sm:text-sm tracking-wider inline-flex items-center gap-1.5"
              >
                <span>READ FEATURED GUIDE</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Search & Category Filter Bar */}
      <div className="bg-white border-4 border-black shadow-[6px_6px_0px_#000] p-4 sm:p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="font-bungee text-sm text-black uppercase">
            BROWSE {filteredPosts.length} OF {posts.length} IN-DEPTH GUIDES
          </p>
          <div className="relative w-full sm:w-72">
            <Search
              className="w-4 h-4 text-black/50 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search guides (e.g. UTM, QR, security)"
              aria-label="Search blog guides"
              className="w-full pl-9 pr-3 py-2 bg-[#FFFDF0] border-2 border-black font-space text-xs sm:text-sm font-bold text-black placeholder:text-black/45 focus:outline-none focus:bg-white"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter blog guides by category">
          {categories.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1 font-bungee text-[11px] uppercase border-2 border-black transition-all cursor-pointer ${
                  active
                    ? "bg-black text-[#FACC15] shadow-[2px_2px_0px_#EF4444] -translate-y-0.5"
                    : "bg-[#FFFDF0] text-black hover:bg-[#FACC15] shadow-[2px_2px_0px_#000]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Article Cards Grid */}
      {filteredPosts.length === 0 ? (
        <div className="bg-white border-4 border-black shadow-[6px_6px_0px_#000] p-10 text-center space-y-3">
          <p className="font-bungee text-xl text-black">NO MATCHING GUIDES FOUND</p>
          <p className="font-space text-sm font-bold text-black/70">
            Try clearing your search or switching back to ALL categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveCategory("ALL");
              setQuery("");
            }}
            className="brutal-btn brutal-btn-yellow px-5 py-2 font-bungee text-xs cursor-pointer"
          >
            RESET FILTERS
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((item, idx) => (
            <article
              key={item.slug}
              className="group bg-white border-4 border-black shadow-[6px_6px_0px_#000] hover:shadow-[10px_10px_0px_#000] hover:-translate-y-1.5 transition-all duration-200 flex flex-col justify-between overflow-hidden"
            >
              <div>
                <div className="relative border-b-3 border-black bg-[#FFFDF0] h-48 overflow-hidden">
                  <Image
                    alt={item.imageAlt}
                    src={item.image}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    loading={idx < 3 ? "eager" : "lazy"}
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span
                    className={`absolute top-3 left-3 px-2.5 py-0.5 text-[11px] font-black uppercase border-2 border-black shadow-[2px_2px_0px_#000] ${item.tagColor}`}
                  >
                    {item.category}
                  </span>
                  <span className="absolute top-3 right-3 font-bungee text-sm px-2 py-0.5 bg-black text-[#FACC15] border-2 border-black shadow-[2px_2px_0px_#fff]">
                    #{item.num}
                  </span>
                </div>

                <div className="p-5 space-y-2.5">
                  <div className="flex flex-wrap items-center gap-3 text-[11px] font-space font-bold text-black/65">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3 h-3 text-[#EF4444]" aria-hidden="true" />
                      {item.readingTime}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-[#F97316]" aria-hidden="true" />
                      {item.updatedLabel}
                    </span>
                  </div>

                  <h2 className="font-bungee text-lg sm:text-xl text-black group-hover:text-[#EF4444] transition-colors leading-snug">
                    <Link href={item.href} className="flex items-start justify-between gap-1">
                      <span>{item.cardTitle}</span>
                      <ArrowUpRight
                        className="w-4 h-4 shrink-0 mt-1 opacity-0 group-hover:opacity-100 transition-opacity"
                        aria-hidden="true"
                      />
                    </Link>
                  </h2>
                  <p className="font-space text-xs sm:text-sm font-medium text-black/75 leading-relaxed">
                    {item.snippet}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-3 border-t-2 border-black/10 flex items-center justify-between text-xs font-bold text-black/65">
                <span>
                  By: <strong className="text-black font-black">{item.author}</strong>
                </span>
                <Link
                  href={item.href}
                  aria-label={`Read ${item.cardTitle}`}
                  className="font-bungee text-xs text-black underline hover:text-[#EF4444]"
                >
                  READ GUIDE →
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
