"use client";

import { useState } from "react";
import Link from "next/link";
import { Article } from "@/lib/types";
import { getCategoryBySlug } from "@/lib/categories";

interface Props {
  articles: Article[];
}

export default function FeaturedCarousel({ articles }: Props) {
  const [current, setCurrent] = useState(0);
  const article = articles[current];
  const category = getCategoryBySlug(article.category);

  return (
    <section className="relative overflow-hidden rounded-2xl border border-border bg-surface">
      <div
        className="relative flex min-h-[280px] flex-col justify-end p-6 sm:min-h-[360px] sm:p-8"
        style={{
          background: `linear-gradient(to top, ${category?.color}33, transparent)`,
        }}
      >
        <div className="absolute inset-0 flex items-center justify-center text-8xl opacity-10">
          🔮
        </div>
        {category && (
          <span
            className="mb-3 inline-block w-fit rounded-full px-3 py-1 text-xs font-medium text-white"
            style={{ backgroundColor: category.color }}
          >
            特集 — {category.name}
          </span>
        )}
        <Link
          href={`/article/${article.slug}`}
          className="relative z-10"
        >
          <h2 className="mb-2 text-xl font-bold text-foreground transition-colors hover:text-primary sm:text-2xl lg:text-3xl">
            {article.title}
          </h2>
        </Link>
        <p className="relative z-10 max-w-2xl text-sm text-muted">
          {article.description}
        </p>

        {/* Dots */}
        <div className="relative z-10 mt-4 flex gap-2">
          {articles.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setCurrent(i)}
              className={`size-2.5 rounded-full transition-all ${
                i === current
                  ? "w-6 bg-primary"
                  : "bg-muted/50 hover:bg-muted"
              }`}
              aria-label={`スライド ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
