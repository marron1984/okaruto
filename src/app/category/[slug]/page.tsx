import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { categories, getCategoryBySlug } from "@/lib/categories";
import {
  getArticlesByCategory,
  getPopularArticles,
} from "@/lib/articles";
import ArticleCard from "@/components/ArticleCard";
import RankingList from "@/components/RankingList";
import Breadcrumb from "@/components/Breadcrumb";
import AdPlaceholder from "@/components/AdPlaceholder";
import { SITE_URL } from "@/lib/constants";

export async function generateStaticParams() {
  return categories.map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return {};

  return {
    title: `${category.name}の記事一覧`,
    description: category.description,
    openGraph: {
      title: `${category.name}の記事一覧`,
      description: category.description,
      url: `${SITE_URL}/category/${slug}`,
    },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const articles = getArticlesByCategory(slug);
  const popular = getPopularArticles(5);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6">
      <Breadcrumb
        items={[
          { label: "トップ", href: "/" },
          { label: category.name },
        ]}
      />

      <header className="mb-8">
        <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
          <span style={{ color: category.color }}>●</span>{" "}
          {category.name}
        </h1>
        <p className="mt-2 text-sm text-muted">{category.description}</p>
      </header>

      <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
        <div>
          {articles.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2">
              {articles.map((article) => (
                <ArticleCard key={article.slug} article={article} />
              ))}
            </div>
          ) : (
            <p className="text-muted">
              このカテゴリの記事はまだありません。
            </p>
          )}
        </div>

        <aside className="space-y-6">
          <RankingList articles={popular} />
          <AdPlaceholder slot="category-sidebar" />
        </aside>
      </div>
    </div>
  );
}
