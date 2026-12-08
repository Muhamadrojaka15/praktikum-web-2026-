import { cn } from "@/lib/utils";

export function Section({
  id,
  title,
  children,
  className,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("mx-auto max-w-5xl px-6 py-16", className)}>
      <h2 className="mb-8 text-3xl font-bold tracking-tight md:text-4xl">{title}</h2>
      {children}
    </section>
  );
}

export function splitTags(s: string) {
  return s
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
}

export function splitLines(s: string) {
  return s.split("\n").filter((l) => l.trim());
}
