import { Category } from "./types";

export const categories: Category[] = [
  {
    slug: "shinrei",
    name: "心霊現象",
    description:
      "科学では説明できない心霊体験や心霊スポットの情報を深掘りします。",
    color: "#8b5cf6",
  },
  {
    slug: "toshi-densetsu",
    name: "都市伝説",
    description:
      "口コミで広がる都市伝説の真相に迫ります。あの噂の裏側とは。",
    color: "#ef4444",
  },
  {
    slug: "mikaiketsu",
    name: "未解決事件",
    description:
      "いまだ真相が明らかになっていない未解決事件を再検証します。",
    color: "#f59e0b",
  },
  {
    slug: "inbouron",
    name: "陰謀論",
    description:
      "世界を動かす陰謀論の数々を客観的な視点から考察します。",
    color: "#10b981",
  },
  {
    slug: "choujou",
    name: "超常現象",
    description:
      "UFO・UMA・超能力など、常識を超えた現象を検証します。",
    color: "#3b82f6",
  },
  {
    slug: "kaigai",
    name: "海外オカルト",
    description:
      "海外で語り継がれるオカルト事象を日本語で詳しく紹介します。",
    color: "#ec4899",
  },
  {
    slug: "kaidan",
    name: "日本の怪談",
    description:
      "古くから伝わる日本の怪談を現代の視点で読み解きます。",
    color: "#6366f1",
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
