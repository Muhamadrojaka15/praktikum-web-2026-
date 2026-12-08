import { cn } from "@/lib/utils";

/** Teks berjalan ala Magic UI Marquee (CSS murni, tanpa JS). */
export function Marquee({ items, className }: { items: string[]; className?: string }) {
  const row = [...items, ...items];
  return (
    <div
      className={cn(
        "relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]",
        className
      )}
      aria-hidden="true"
    >
      <div className="marquee-track flex w-max animate-marquee gap-10">
        {row.map((t, i) => (
          <span key={i} className="font-display text-2xl font-semibold text-muted-foreground/50">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}
