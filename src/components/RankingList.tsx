import Link from "next/link";
import { Article } from "@/lib/types";

interface Props {
  articles: Article[];
  title?: string;
}

export default function RankingList({
  articles,
  title = "人気記事ランキング",
}: Props) {
  return (
    <section>
      <h2 className="mb-4 text-lg font-bold text-foreground">{title}</h2>
      <div className="space-y-2">
        {articles.map((article, i) => (
          <Link
            key={article.slug}
            href={`/article/${article.slug}`}
            className="group flex items-start gap-3 rounded-lg border border-border bg-surface p-3 transition-all hover:border-primary/30"
          >
            <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/20 text-xs font-bold text-primary">
              {i + 1}
            </span>
            <div className="min-w-0 flex-1">
              <p className="line-clamp-2 text-sm font-medium text-foreground transition-colors group-hover:text-primary">
                {article.title}
              </p>
              <span className="mt-1 text-xs text-muted">
                {article.views.toLocaleString()} views
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
