export interface Article {
  slug: string;
  title: string;
  description: string;
  category: CategorySlug;
  publishedAt: string;
  updatedAt?: string;
  thumbnail: string;
  content: ArticleSection[];
  tags: string[];
  views: number;
}

export interface ArticleSection {
  heading: string;
  body: string;
}

export type CategorySlug =
  | "shinrei"
  | "toshi-densetsu"
  | "mikaiketsu"
  | "inbouron"
  | "choujou"
  | "kaigai"
  | "kaidan";

export interface Category {
  slug: CategorySlug;
  name: string;
  description: string;
  color: string;
}
