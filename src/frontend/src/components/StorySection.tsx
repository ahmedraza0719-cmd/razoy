import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import { cn } from "@/lib/utils";

export function StorySection() {
  const { ref: tagRef, isVisible: tagVisible } = useIntersectionObserver({
    threshold: 0.15,
  });
  const { ref: headRef, isVisible: headVisible } = useIntersectionObserver({
    threshold: 0.15,
  });
  const { ref: bodyRef, isVisible: bodyVisible } = useIntersectionObserver({
    threshold: 0.15,
  });
  const { ref: imgRef, isVisible: imgVisible } = useIntersectionObserver({
    threshold: 0.1,
  });

  return (
    <section
      id="story"
      className="py-24 md:py-36 px-6 md:px-12 bg-card"
      data-ocid="story.section"
    >
      <div className="max-w-[1440px] mx-auto">
        <div className="grid md:grid-cols-2 gap-12 md:gap-24 items-center">
          {/* Text */}
          <div className="order-2 md:order-1">
            <span
              ref={tagRef as React.RefObject<HTMLSpanElement>}
              className={cn(
                "font-body text-[10px] uppercase tracking-[0.3em] text-muted-foreground block mb-6 transition-all duration-700",
                tagVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4",
              )}
            >
              Brand Story
            </span>

            <h2
              ref={headRef as React.RefObject<HTMLHeadingElement>}
              className={cn(
                "font-display font-bold uppercase leading-tight text-foreground mb-8 transition-all duration-700 delay-150",
                "text-[clamp(2rem,4vw,3.5rem)] tracking-[-0.01em]",
                headVisible
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 -translate-x-6",
              )}
            >
              Elevating Tailoring Through Geometric Precision.
            </h2>

            <div
              ref={bodyRef as React.RefObject<HTMLDivElement>}
              className={cn(
                "transition-all duration-700 delay-300",
                bodyVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4",
              )}
            >
              <p className="font-body text-base text-muted-foreground leading-relaxed mb-6">
                RAZOY was founded on a single conviction: that the future of
                fashion is defined by architectural precision, not
                ornamentation. Every seam is a decision. Every cut is a
                statement.
              </p>
              <p className="font-body text-base text-muted-foreground leading-relaxed mb-10">
                Rooted in industrial craft and elevated by digital
                manufacturing, each RAZOY piece is engineered from the inside
                out — laser-fused seams, pressure-bonded linings, and hardware
                machined to micron tolerances.
              </p>
              <div className="grid grid-cols-3 gap-8 border-t border-border pt-8">
                {[
                  { value: "2021", label: "Founded" },
                  { value: "12", label: "Annual Pieces" },
                  { value: "100%", label: "Laser Cut" },
                ].map(({ value, label }) => (
                  <div key={label}>
                    <p className="font-display text-2xl font-bold text-foreground mb-1">
                      {value}
                    </p>
                    <p className="font-body text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                      {label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Image */}
          <div
            ref={imgRef as React.RefObject<HTMLDivElement>}
            className={cn(
              "order-1 md:order-2 relative aspect-[3/4] overflow-hidden transition-all duration-1000",
              imgVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-8",
            )}
          >
            <img
              src="/assets/generated/razoy-story.dim_1200x800.jpg"
              alt="RAZOY brand story — a figure in a black coat in a dark urban environment"
              className="w-full h-full object-cover object-top"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
