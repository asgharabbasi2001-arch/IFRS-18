import type { Source } from "@/lib/content";

// The small "Source: ..." line shown under each fact.
export default function Sources({ items }: { items: Source[] }) {
  return (
    <p className="source">
      {items.length === 1 ? "Source: " : "Sources: "}
      {items.map((source, index) => (
        <span key={source.url}>
          {index > 0 && "; "}
          <a href={source.url} target="_blank" rel="noreferrer">
            {source.name}
          </a>
        </span>
      ))}
    </p>
  );
}
