import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import { cn } from "@/lib/utils";
import type { LookbookItem } from "@/types";

const ITEMS: LookbookItem[] = [
  {
    id: "neutron-blazer",
    name: "Neutron Blazer",
    price: "$2,800",
    image: "/assets/generated/razoy-lookbook-blazer.dim_800x1000.jpg",
    category: "Tailoring",
  },
  {
    id: "axis-shirt",
    name: "Axis Shirt",
    price: "$960",
    image: "/assets/generated/razoy-lookbook-belt.dim_800x1000.jpg",
    category: "Shirting",
  },
  {
    id: "argent-belt",
    name: "Argent Belt",
    price: "$650",
    image: "/assets/generated/razoy-lookbook-belt.dim_800x1000.jpg",
    category: "Accessories",
  },
  {
    id: "cosmos-jacket",
    name: "Cosmos Jacket",
    price: "$3,200",
    image: "/assets/generated/razoy-lookbook-jacket.dim_800x1000.jpg",
    category: "Outerwear",
  },
  {
    id: "argent-belt-2",
    name: "Argent Belt II",
    price: "$550",
    image: "/assets/generated/razoy-lookbook-belt.dim_800x1000.jpg",
    category: "Accessories",
  },
  {
    id: "cosmos-jacket-2",
    name: "Cosmos Jacket Noir",
    price: "$3,200",
    image: "/assets/generated/razoy-lookbook-jacket.dim_800x1000.jpg",
    category: "Outerwear",
  },
];

interface LookbookCardProps {
  item: LookbookItem;
  index: number;
}

function LookbookCard({ item, index }: LookbookCardProps) {
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.1 });

  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className={cn(
        "group relative overflow-hidden bg-card border border-border/60 transition-all duration-700 cursor-default",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8",
      )}
      style={{ transitionDelay: `${index * 80}ms` }}
      data-ocid={`lookbook.item.${index + 1}`}
    >
      {/* Image */}
      <div className="aspect-[4/5] overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
      </div>
      {/* Details */}
      <div className="p-4 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="font-body text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-1 truncate">
            {item.category}
          </p>
          <p className="font-display text-sm font-medium uppercase tracking-[0.1em] text-foreground truncate">
            {item.name}
          </p>
        </div>
        <span className="font-body text-[11px] text-muted-foreground shrink-0">
          {item.price}
        </span>
      </div>
    </div>
  );
}

export function LookbookSection() {
  const { ref: headRef, isVisible: headVisible } = useIntersectionObserver({
    threshold: 0.2,
  });

  return (
    <section
      id="lookbook"
      className="py-24 md:py-36 px-6 md:px-12 bg-background"
      data-ocid="lookbook.section"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* Header */}
        <div
          ref={headRef as React.RefObject<HTMLDivElement>}
          className={cn(
            "flex items-end justify-between mb-14 border-b border-border pb-6 transition-all duration-700",
            headVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-4",
          )}
        >
          <div>
            <span className="font-body text-[10px] uppercase tracking-[0.3em] text-muted-foreground block mb-2">
              SS26 Collection
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold uppercase tracking-[0.05em] text-foreground">
              Collection Highlights
            </h2>
          </div>
          <span className="hidden md:block font-body text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            {ITEMS.length} Pieces
          </span>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {ITEMS.map((item, i) => (
            <LookbookCard key={item.id} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
