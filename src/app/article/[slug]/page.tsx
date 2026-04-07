import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  articles,
  getArticleBySlug,
  getRelatedArticles,
} from "@/lib/articles";
import { getCategoryBySlug } from "@/lib/categories";
import Breadcrumb from "@/components/Breadcrumb";
import TableOfContents from "@/components/TableOfContents";
import RelatedArticles from "@/components/RelatedArticles";
import AdPlaceholder from "@/components/AdPlaceholder";
import { SITE_URL, SITE_NAME } from "@/lib/constants";

export async function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};

  return {
    title: article.title,
    description: article.description,
    openGraph: {
      type: "article",
      title: article.title,
      description: article.description,
      url: `${SITE_URL}/article/${slug}`,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt ?? article.publishedAt,
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.description,
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const category = getCategoryBySlug(article.category);
  const related = getRelatedArticles(slug, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt ?? article.publishedAt,
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}/article/${slug}`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article className="mx-auto max-w-4xl px-4 py-6">
        <Breadcrumb
          items={[
            { label: "トップ", href: "/" },
            {
              label: category?.name ?? "",
              href: `/category/${article.category}`,
            },
            { label: article.title },
          ]}
        />

        {/* Header */}
        <header className="mb-8">
          {category && (
            <Link
              href={`/category/${category.slug}`}
              className="mb-3 inline-block rounded-full px-3 py-1 text-xs font-medium text-white"
              style={{ backgroundColor: category.color }}
            >
              {category.name}
            </Link>
          )}
          <h1 className="mb-4 text-2xl font-bold leading-tight text-foreground sm:text-3xl lg:text-4xl">
            {article.title}
          </h1>
          <div className="flex flex-wrap items-center gap-3 text-sm text-muted">
            <time dateTime={article.publishedAt}>
              {new Date(article.publishedAt).toLocaleDateString("ja-JP")}
            </time>
            <span>·</span>
            <span>{article.views.toLocaleString()} views</span>
          </div>
          {article.tags.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {article.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-border px-2.5 py-0.5 text-xs text-muted"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </header>

        {/* TOC */}
        <TableOfContents sections={article.content} />

        <AdPlaceholder className="my-8" slot="article-top" />

        {/* Body */}
        <div className="article-body mt-8">
          {article.content.map((section, i) => (
            <section key={i} id={`section-${i}`}>
              <h2>{section.heading}</h2>
              {section.body.split("\n\n").map((paragraph, j) => (
                <p key={j}>{paragraph}</p>
              ))}
            </section>
          ))}
        </div>

        {/* Summary */}
        <div className="mt-12 rounded-xl border border-primary/30 bg-primary/5 p-6">
          <h2 className="mb-3 text-lg font-bold text-foreground">まとめ</h2>
          <p className="text-sm leading-relaxed text-muted">
            {article.description}
          </p>
        </div>

        <AdPlaceholder className="my-8" slot="article-bottom" />

        {/* Next article CTA */}
        {related.length > 0 && (
          <div className="mt-8 rounded-xl border border-border bg-surface p-5 text-center">
            <p className="mb-2 text-sm text-muted">次に読む</p>
            <Link
              href={`/article/${related[0].slug}`}
              className="text-lg font-bold text-foreground transition-colors hover:text-primary"
            >
              {related[0].title} →
            </Link>
          </div>
        )}

        {/* Related articles */}
        <RelatedArticles articles={related} />
      </article>
    </>
  );
}
