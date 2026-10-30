import { useState } from "react";
import { Plus, ArrowUpRight } from "lucide-react";
import { ArtImage } from "@/components/art-image";
import { CATEGORIES, type PortfolioItem } from "@/lib/portfolio";
import { cn } from "@/lib/utils";

export function PortfolioGrid({
  items,
  showFilters = true,
  limit,
  className,
}: {
  items: PortfolioItem[];
  showFilters?: boolean;
  limit?: number;
  className?: string;
}) {
  const [active, setActive] = useState<string>("All");

  const filtered =
    active === "All" ? items : items.filter((item) => item.category === active);
  const shown = limit ? filtered.slice(0, limit) : filtered;

  return (
    <div className={className}>
      {showFilters && (
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {["All", ...CATEGORIES].map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setActive(category)}
              className={cn(
                "rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300",
                active === category
                  ? "bg-primary text-primary-foreground shadow-[0_10px_30px_-12px_color-mix(in_oklab,var(--color-primary)_75%,transparent)]"
                  : "border border-border bg-card/60 text-muted-foreground hover:border-primary/50 hover:text-foreground",
              )}
            >
              {category}
            </button>
          ))}
        </div>
      )}

      {shown.length === 0 ? (
        <p className="py-16 text-center text-muted-foreground">
          No projects in this category yet — check back soon.
        </p>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((item) => (
            <figure
              key={item.id}
              className="group relative aspect-square overflow-hidden rounded-3xl border border-border bg-card"
            >
              <ArtImage
                src={item.image_url}
                alt={item.title}
                className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95" />
              <figcaption className="absolute inset-x-0 bottom-0 p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary-glow">
                  {item.category}
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-foreground">
                  {item.title}
                </h3>
                {item.description && (
                  <p className="mt-2 max-h-0 overflow-hidden text-sm leading-relaxed text-muted-foreground opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100">
                    {item.description}
                  </p>
                )}
              </figcaption>
              <div className="absolute right-5 top-5 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-primary/90 text-primary-foreground opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                <ArrowUpRight className="h-4 w-4" />
              </div>
            </figure>
          ))}
        </div>
      )}

      {limit && filtered.length > limit && (
        <p className="mt-8 flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <Plus className="h-4 w-4 text-primary" />
          {filtered.length - limit} more projects in the full portfolio
        </p>
      )}
    </div>
  );
}
