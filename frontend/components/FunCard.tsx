import { Check } from "lucide-react";
import type { CSSProperties, ReactNode } from "react";
import { Emoji } from "./Emoji";
import { cx } from "./ui";

const tones = ["mint", "sky", "peach", "lavender", "butter", "pink"] as const;
type Tone = (typeof tones)[number];

export const toneAt = (index: number): Tone => tones[index % tones.length];

export function FunCard({
  tone,
  layout = "row",
  icon,
  emoji,
  title,
  children,
  className,
}: {
  tone: Tone;
  layout?: "row" | "panel" | "night";
  icon?: ReactNode;
  emoji?: string;
  title: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  const night = layout === "night";

  return (
    <article
      className={cx(
        "grid h-full content-start",
        layout === "panel" && "gap-4 rounded-3xl border-2 border-line bg-surface p-5 shadow-soft transition duration-300 hover:-translate-y-0.5 hover:shadow-lift sm:p-6",
        layout === "row" && "grid-cols-[auto_minmax(0,1fr)] gap-3.5 py-6 sm:gap-4",
        night && "grid-cols-1 gap-6 rounded-[28px] border-2 border-line bg-surface p-6 shadow-soft transition duration-300 hover:-translate-y-0.5 hover:shadow-lift sm:gap-8 sm:p-8",
        className
      )}
      style={{
        "--card-tint": `var(--color-tone-${tone})`,
        "--card-ink": `var(--color-tone-${tone}-ink)`,
      } as CSSProperties}
    >
      <span aria-hidden="true" className={cx(
        "grid size-11 shrink-0 place-items-center sm:size-12",
        "rounded-2xl bg-[var(--card-tint)] text-[var(--card-ink)]"
      )}>
        {icon ?? (emoji && <Emoji e={emoji} size={28} />)}
      </span>
      <div>
        <h3 className="mb-1.5 text-lg leading-snug text-ink sm:text-xl tracking-tight">{title}</h3>
        <div className="text-base leading-relaxed text-ink-soft">{children}</div>
      </div>
    </article>
  );
}

export function FunList({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5">
          <Check aria-hidden="true" size={17} className="mt-1 shrink-0 text-[var(--card-ink)]" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
