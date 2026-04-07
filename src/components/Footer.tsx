import Link from "next/link";
import { categories } from "@/lib/categories";
import { SITE_NAME } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {/* Brand */}
          <div>
            <p className="text-xl font-extrabold tracking-wider text-primary">
              {SITE_NAME}
            </p>
            <p className="mt-2 text-sm text-muted">
              オカルト・都市伝説・心霊・未解決事件の深層に迫る情報メディア
            </p>
          </div>

          {/* Categories */}
          <div>
            <p className="mb-3 text-sm font-semibold text-foreground">
              カテゴリ
            </p>
            <ul className="space-y-1.5">
              {categories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/category/${cat.slug}`}
                    className="text-sm text-muted transition-colors hover:text-primary"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links */}
          <div>
            <p className="mb-3 text-sm font-semibold text-foreground">
              サイト情報
            </p>
            <ul className="space-y-1.5">
              <li>
                <Link
                  href="/"
                  className="text-sm text-muted transition-colors hover:text-primary"
                >
                  トップページ
                </Link>
              </li>
              <li>
                <span className="text-sm text-muted">
                  プライバシーポリシー
                </span>
              </li>
              <li>
                <span className="text-sm text-muted">お問い合わせ</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-6 text-center text-xs text-muted">
          &copy; {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
