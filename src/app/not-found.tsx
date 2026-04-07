import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <p className="mb-2 text-6xl font-extrabold text-primary">404</p>
      <h1 className="mb-4 text-xl font-bold text-foreground">
        ページが見つかりませんでした
      </h1>
      <p className="mb-8 text-sm text-muted">
        お探しのページは存在しないか、移動した可能性があります。
      </p>
      <Link
        href="/"
        className="rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-dark"
      >
        トップに戻る
      </Link>
    </div>
  );
}
