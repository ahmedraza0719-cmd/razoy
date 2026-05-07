import { cn } from "@/lib/utils";
import type { NavItem } from "@/types";
import { useEffect, useState } from "react";

const navItems: NavItem[] = [
  { label: "Collection", href: "#lookbook" },
  { label: "Brand Story", href: "#story" },
  { label: "Waitlist", href: "#waitlist" },
];

function scrollToSection(href: string) {
  const id = href.replace("#", "");
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        scrolled
          ? "bg-card/95 backdrop-blur-md border-b border-border shadow-subtle"
          : "bg-transparent",
      )}
      data-ocid="header"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 h-16 flex items-center justify-between">
        {/* Wordmark */}
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="font-display font-bold text-xl tracking-[0.25em] text-foreground uppercase transition-smooth hover:text-silver-accent"
          data-ocid="header.logo"
          aria-label="RAZOY — scroll to top"
        >
          RAZOY
        </button>

        {/* Nav */}
        <nav
          className="hidden md:flex items-center gap-10"
          aria-label="Main navigation"
        >
          {navItems.map((item) => (
            <button
              key={item.href}
              type="button"
              onClick={() => scrollToSection(item.href)}
              className="font-body text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground hover:text-foreground transition-smooth"
              data-ocid={`header.nav.${item.label.toLowerCase().replace(" ", "-")}`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Mobile CTA */}
        <button
          type="button"
          onClick={() => scrollToSection("waitlist")}
          className="md:hidden font-body text-[11px] uppercase tracking-[0.18em] text-muted-foreground hover:text-foreground transition-smooth"
          data-ocid="header.waitlist_button"
        >
          Join
        </button>
      </div>
    </header>
  );
}
