import { Badge } from "@/components/ui/badge";
import type { Entry } from "@/data/portfolio";
import { splitLines, splitTags } from "./Section";

export function Timeline({ items }: { items: Entry[] }) {
  return (
    <ol className="ml-2 space-y-8 border-l-2 border-border pl-6">
      {items.map((e) => (
        <li key={e.title} className="relative">
          <span className="absolute -left-[31px] top-1.5 size-3 rounded-full border-2 border-primary bg-background" />
          <p className="text-sm text-muted-foreground">{e.period}</p>
          <h3 className="text-xl font-semibold">{e.title}</h3>
          {e.sub && <p className="text-sm font-medium text-glow">{e.sub}</p>}
          {e.desc && (
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted-foreground">
              {splitLines(e.desc).map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          )}
          {e.tags && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {splitTags(e.tags).map((t) => (
                <Badge key={t} variant="outline">
                  {t}
                </Badge>
              ))}
            </div>
          )}
        </li>
      ))}
    </ol>
  );
}
