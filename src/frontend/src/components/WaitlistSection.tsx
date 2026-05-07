import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import { useJoinWaitlist, useWaitlistCount } from "@/hooks/useQueries";
import { cn } from "@/lib/utils";
import type { WaitlistState } from "@/types";
import { useState } from "react";

export function WaitlistSection() {
  const { ref: sectionRef, isVisible: sectionVisible } =
    useIntersectionObserver({ threshold: 0.1 });
  const { data: count } = useWaitlistCount();
  const { mutate: join, isPending } = useJoinWaitlist();

  const [email, setEmail] = useState("");
  const [state, setState] = useState<WaitlistState>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim() || isPending) return;
    setState("loading");
    setErrorMsg("");
    join(email.trim(), {
      onSuccess: (result) => {
        if (result.__kind__ === "ok") {
          setState("success");
          setEmail("");
        } else if (result.__kind__ === "duplicate") {
          setState("duplicate");
        } else {
          setState("error");
          setErrorMsg("Invalid email address.");
        }
      },
      onError: () => {
        setState("error");
        setErrorMsg("Something went wrong. Please try again.");
      },
    });
  }

  return (
    <section
      id="waitlist"
      className="py-24 md:py-40 px-6 md:px-12 bg-background relative overflow-hidden"
      data-ocid="waitlist.section"
    >
      {/* Subtle grid texture */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(oklch(0.95 0 0) 1px, transparent 1px), linear-gradient(90deg, oklch(0.95 0 0) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div
        ref={sectionRef as React.RefObject<HTMLDivElement>}
        className={cn(
          "relative z-10 max-w-2xl mx-auto text-center transition-all duration-1000",
          sectionVisible
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-10",
        )}
      >
        <span className="font-body text-[10px] uppercase tracking-[0.35em] text-muted-foreground block mb-6">
          Exclusive Access
        </span>

        <h2 className="font-display font-bold uppercase leading-tight text-foreground mb-4 text-[clamp(2rem,5vw,4rem)] tracking-[-0.01em]">
          Stay Informed
        </h2>

        <p className="font-body text-sm text-muted-foreground uppercase tracking-[0.1em] mb-3">
          Subscribe for exclusive releases.
        </p>

        {count !== undefined && count > BigInt(0) && (
          <p className="font-body text-[11px] text-muted-foreground/60 mb-10 uppercase tracking-[0.15em]">
            {count.toString()} members ahead of you
          </p>
        )}

        {count === undefined || count === BigInt(0) ? (
          <div className="mb-10" />
        ) : null}

        {state === "success" ? (
          <div
            className="border border-border/60 py-8 px-6 text-center"
            data-ocid="waitlist.success_state"
          >
            <p className="font-display text-lg font-bold uppercase tracking-[0.1em] text-foreground mb-2">
              You’re on the list.
            </p>
            <p className="font-body text-sm text-muted-foreground">
              We’ll be in touch before the drop.
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row items-stretch gap-0 max-w-lg mx-auto"
            noValidate
            data-ocid="waitlist.form"
          >
            <label htmlFor="waitlist-email" className="sr-only">
              Email address
            </label>
            <input
              id="waitlist-email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (state !== "idle") setState("idle");
              }}
              placeholder="Enter your email"
              className="flex-1 min-w-0 bg-card border border-border text-foreground placeholder:text-muted-foreground/40 font-body text-sm px-5 py-3.5 outline-none focus:border-foreground/50 transition-smooth"
              disabled={isPending}
              data-ocid="waitlist.input"
              aria-describedby={errorMsg ? "waitlist-error" : undefined}
            />
            <button
              type="submit"
              disabled={isPending || !email.trim()}
              className={cn(
                "font-body text-[11px] uppercase tracking-[0.2em] px-8 py-3.5 border border-l-0 border-foreground/60 text-foreground transition-smooth whitespace-nowrap",
                isPending
                  ? "opacity-50 cursor-not-allowed"
                  : "hover:bg-foreground hover:text-background",
              )}
              data-ocid="waitlist.submit_button"
            >
              {isPending ? "Joining…" : "Join"}
            </button>
          </form>
        )}

        {/* Error states */}
        {state === "duplicate" && (
          <p
            id="waitlist-error"
            className="mt-3 font-body text-xs text-muted-foreground uppercase tracking-[0.12em]"
            data-ocid="waitlist.error_state"
          >
            Already registered. See you at the drop.
          </p>
        )}
        {state === "error" && errorMsg && (
          <p
            id="waitlist-error"
            className="mt-3 font-body text-xs text-muted-foreground uppercase tracking-[0.12em]"
            data-ocid="waitlist.error_state"
          >
            {errorMsg}
          </p>
        )}
      </div>
    </section>
  );
}
