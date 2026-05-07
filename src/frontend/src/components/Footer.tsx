const year = new Date().getFullYear();
const hostname = typeof window !== "undefined" ? window.location.hostname : "";
const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

export function Footer() {
  return (
    <footer
      className="bg-card border-t border-border py-10 px-6 md:px-12"
      data-ocid="footer"
    >
      <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="font-display font-bold text-sm tracking-[0.25em] text-foreground uppercase">
          RAZOY
        </span>
        <p className="font-body text-[11px] uppercase tracking-[0.15em] text-muted-foreground">
          © {year}. Built with love using{" "}
          <a
            href={caffeineUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground/60 hover:text-foreground transition-smooth"
          >
            caffeine.ai
          </a>
        </p>
        <div className="flex items-center gap-6">
          {["Legal", "Contact", "Privacy"].map((link) => (
            <span
              key={link}
              className="font-body text-[11px] uppercase tracking-[0.15em] text-muted-foreground"
            >
              {link}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}
