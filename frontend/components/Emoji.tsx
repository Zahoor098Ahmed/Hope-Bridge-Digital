import type { CSSProperties } from "react";
import { fluentEmoji } from "@/lib/fluent-emoji";
import { cx } from "./ui";

/** Same rule as scripts/sync-emoji.mjs: code points joined by "-", without the FE0F selector. */
export function emojiKey(e: string) {
  return [...e]
    .map((c) => c.codePointAt(0)!.toString(16))
    .filter((h) => h !== "fe0f")
    .join("-");
}

/**
 * An emoji drawn with Microsoft's Fluent 3D artwork (MIT), so it looks the same on every device.
 * Falls back to the system emoji when there is no artwork. Run `npm run emoji` after adding new ones.
 */
export function Emoji({
  e,
  size = "1em",
  label,
  className,
  style,
}: {
  e: string;
  /** Any CSS length: 48, "3rem", "12cqw"... */
  size?: number | string;
  /** Accessible name; leave out for decorative emoji. */
  label?: string;
  className?: string;
  style?: CSSProperties;
}) {
  const key = emojiKey(e);
  const a11y = label ? { role: "img", "aria-label": label } : { "aria-hidden": true as const };
  if (!fluentEmoji.has(key))
    return (
      <span {...a11y} className={cx("inline-block leading-none", className)} style={{ fontSize: size, ...style }}>
        {e}
      </span>
    );
  return (
    // eslint-disable-next-line @next/next/no-img-element -- tiny static artwork, no optimisation needed
    <img
      src={`/fluent/${key}.webp`}
      alt={label ?? ""}
      {...(label ? {} : { "aria-hidden": true })}
      draggable={false}
      loading="lazy"
      decoding="async"
      className={cx("inline-block shrink-0 select-none", className)}
      style={{ width: size, height: size, ...style }}
    />
  );
}
