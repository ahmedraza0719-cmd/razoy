import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import { cn } from "@/lib/utils";

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

export function HeroSection() {
  const { ref: tagRef, isVisible: tagVisible } = useIntersectionObserver({
    threshold: 0.1,
  });
  const { ref: headRef, isVisible: headVisible } = useIntersectionObserver({
    threshold: 0.1,
  });
  const { ref: subRef, isVisible: subVisible } = useIntersectionObserver({
    threshold: 0.1,
  });
  const { ref: ctaRef, isVisible: ctaVisible } = useIntersectionObserver({
    threshold: 0.1,
  });

  return (
    <section
      id="hero"
      className="relative flex flex-col items-center justify-center min-h-screen overflow-hidden"
      data-ocid="hero.section"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="/assets/generated/razoy-hero.dim_1600x900.jpg"
          alt="RAZOY — Futuristic Tailoring"
          className="w-full h-full object-cover object-center"
          loading="eager"
        />
        <div className="absolute inset-0 bg-background/70" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-transparent to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-4xl mx-auto">
        <span
          ref={tagRef as React.RefObject<HTMLSpanElement>}
          className={cn(
            "font-body text-[10px] uppercase tracking-[0.35em] text-silver-accent mb-8 transition-all duration-700",
            tagVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-4",
          )}
        >
          Future Tailoring &nbsp;&mdash;&nbsp; Geometric Precision
        </span>

        <h1
          ref={headRef as React.RefObject<HTMLHeadingElement>}
          className={cn(
            "font-display font-bold uppercase leading-none tracking-[-0.02em] text-foreground mb-6 transition-all duration-700 delay-150",
            "text-[clamp(4rem,12vw,11rem)]",
            headVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-6",
          )}
        >
          RAZOY
        </h1>

        <p
          ref={subRef as React.RefObject<HTMLParagraphElement>}
          className={cn(
            "font-body text-sm md:text-base uppercase tracking-[0.2em] text-muted-foreground mb-14 transition-all duration-700 delay-300",
            subVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-4",
          )}
        >
          Future Tailoring. Minimalist Luxury.
        </p>

        <div
          ref={ctaRef as React.RefObject<HTMLDivElement>}
          className={cn(
            "flex flex-col sm:flex-row items-center gap-4 transition-all duration-700 delay-500",
            ctaVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-4",
          )}
        >
          <button
            type="button"
            onClick={() => scrollToSection("lookbook")}
            className="font-body text-[11px] uppercase tracking-[0.2em] px-8 py-3 border border-foreground/40 text-foreground hover:border-foreground transition-smooth"
            data-ocid="hero.explore_button"
          >
            Explore Collection
          </button>
          <button
            type="button"
            onClick={() => scrollToSection("waitlist")}
            className="font-body text-[11px] uppercase tracking-[0.2em] px-8 py-3 bg-foreground text-background hover:bg-foreground/90 transition-smooth"
            data-ocid="hero.waitlist_button"
          >
            Join Waitlist
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <span className="font-body text-[9px] uppercase tracking-[0.3em] text-foreground">
          Scroll
        </span>
        <div className="w-px h-12 bg-foreground/30 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1/2 bg-foreground animate-[slide-in-up_1.5s_ease-in-out_infinite]" />
        </div>
      </div>
    </section>
  );
}
