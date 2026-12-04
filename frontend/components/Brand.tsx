import Link from "next/link";
import { LogoMark } from "./Logo";
import { cx } from "./ui";

/** Logo + two-line "Hope Bridge / DIGITAL" lockup, shared by the navbar and the footer. */
export function Brand({
  onDark = false,
  accent = "#ff8a6b",
  size = "md",
  className,
  onClick,
}: {
  onDark?: boolean; // true: white title (over the hero or the dark footer); false: dark title
  accent?: string; // colour of the "Digital" line
  size?: "md" | "lg";
  className?: string;
  onClick?: () => void;
}) {
  const lg = size === "lg";
  return (
    <Link
      href="/"
      aria-label="Hope Bridge Digital home"
      onClick={onClick}
      className={cx("group flex min-w-0 shrink-0 items-center gap-3 no-underline", className)}
    >
      <LogoMark
        className={cx(
          "w-auto shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-rotate-6 group-hover:scale-110",
          lg ? "h-12 sm:h-14" : "h-10 sm:h-12"
        )}
      />
      <span className="flex flex-col leading-none">
        <span
          className={cx(
            "font-display tracking-[0.015em] whitespace-nowrap transition-colors",
            lg ? "text-[1.75rem] sm:text-[2rem]" : "text-[1.45rem] sm:text-[1.6rem]",
            onDark ? "text-white" : "text-ink"
          )}
        >
          Hope Bridge
        </span>
        <span className="mt-1 flex items-center gap-2">
          <span aria-hidden="true" style={{ backgroundColor: accent }} className="h-[2px] w-5 rounded-full transition-all duration-500 group-hover:w-8" />
          <span style={{ color: accent }} className={cx("font-extrabold tracking-[0.42em] uppercase", lg ? "text-[0.74rem] sm:text-[0.8rem]" : "text-[0.62rem] sm:text-[0.68rem]")}>
            Digital
          </span>
        </span>
      </span>
    </Link>
  );
}
