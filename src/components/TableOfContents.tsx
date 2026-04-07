import { ArticleSection } from "@/lib/types";

interface Props {
  sections: ArticleSection[];
}

export default function TableOfContents({ sections }: Props) {
  return (
    <nav className="rounded-xl border border-border bg-surface p-5">
      <p className="mb-3 text-sm font-bold text-foreground">目次</p>
      <ol className="space-y-2">
        {sections.map((section, i) => (
          <li key={i}>
            <a
              href={`#section-${i}`}
              className="text-sm text-muted transition-colors hover:text-primary"
            >
              {i + 1}. {section.heading}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
