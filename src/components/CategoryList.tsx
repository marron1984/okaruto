import Link from "next/link";
import { categories } from "@/lib/categories";

export default function CategoryList() {
  return (
    <section>
      <h2 className="mb-4 text-lg font-bold text-foreground">カテゴリ</h2>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
        {categories.map((cat) => (
          <Link
            key={cat.slug}
            href={`/category/${cat.slug}`}
            className="group rounded-lg border border-border bg-surface p-3 transition-all hover:border-primary/30 hover:shadow-md hover:shadow-primary/5"
          >
            <span
              className="mb-1 block text-sm font-semibold transition-colors group-hover:text-primary"
              style={{ color: cat.color }}
            >
              {cat.name}
            </span>
            <span className="line-clamp-2 text-xs text-muted">
              {cat.description}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
