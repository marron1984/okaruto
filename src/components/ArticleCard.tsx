import Link from "next/link";
import { Article } from "@/lib/types";
import { getCategoryBySlug } from "@/lib/categories";

interface Props {
  article: Article;
  priority?: boolean;
}

export default function ArticleCard({ article, priority = false }: Props) {
  const category = getCategoryBySlug(article.category);

  return (
    <Link href={`/article/${article.slug}`} className="group block">
      <article className="overflow-hidden rounded-xl border border-border bg-surface transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5">
        {/* Thumbnail placeholder */}
        <div className="relative aspect-video overflow-hidden bg-surface-hover">
          <div
            className="absolute inset-0 flex items-center justify-center text-4xl opacity-30"
            style={{ background: `linear-gradient(135deg, ${category?.color}22, transparent)` }}
          >
            👁
          </div>
          {/* Category badge */}
          {category && (
            <span
              className="absolute left-3 top-3 rounded-full px-2.5 py-0.5 text-xs font-medium text-white"
              style={{ backgroundColor: category.color }}
            >
              {category.name}
            </span>
          )}
          {priority && (
            <span className="absolute right-3 top-3 rounded-full bg-accent px-2.5 py-0.5 text-xs font-bold text-white">
              注目
            </span>
          )}
        </div>

        <div className="p-4">
          <h3 className="mb-2 text-base font-bold leading-snug text-foreground transition-colors group-hover:text-primary sm:text-lg">
            {article.title}
          </h3>
          <p className="mb-3 line-clamp-2 text-sm text-muted">
            {article.description}
          </p>
          <div className="flex items-center justify-between text-xs text-muted">
            <time dateTime={article.publishedAt}>
              {new Date(article.publishedAt).toLocaleDateString("ja-JP")}
            </time>
            <span>{article.views.toLocaleString()} views</span>
          </div>
        </div>
      </article>
    </Link>
  );
}
