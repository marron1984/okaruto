import { getLatestArticles, getPopularArticles } from "@/lib/articles";
import ArticleCard from "@/components/ArticleCard";
import CategoryList from "@/components/CategoryList";
import RankingList from "@/components/RankingList";
import FeaturedCarousel from "@/components/FeaturedCarousel";
import AdPlaceholder from "@/components/AdPlaceholder";

export default function HomePage() {
  const latest = getLatestArticles(10);
  const popular = getPopularArticles(5);
  const featured = latest.slice(0, 3);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      {/* Featured */}
      <FeaturedCarousel articles={featured} />

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_300px]">
        {/* Main column */}
        <div>
          {/* Latest articles */}
          <section>
            <h2 className="mb-5 text-xl font-bold text-foreground">
              最新記事
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {latest.map((article, i) => (
                <ArticleCard
                  key={article.slug}
                  article={article}
                  priority={i < 2}
                />
              ))}
            </div>
          </section>

          <AdPlaceholder className="my-8" slot="home-mid" />

          {/* Categories */}
          <CategoryList />
        </div>

        {/* Sidebar */}
        <aside className="space-y-6">
          <RankingList articles={popular} />
          <AdPlaceholder slot="sidebar-1" />
        </aside>
      </div>
    </div>
  );
}
