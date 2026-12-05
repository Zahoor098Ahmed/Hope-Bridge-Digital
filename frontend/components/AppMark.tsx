import Image from "next/image";
import type { AppInfo } from "@/lib/apps";
import { GraduationCap, HeartHandshake, Mic, SpellCheck, Sprout, Target } from "lucide-react";
import { cx } from "./ui";

const marks = {
  "angel-artic": Mic,
  "spell-pals": SpellCheck,
  "kids-learning": GraduationCap,
  bloomlearn: Sprout,
  "bloom-focus": Target,
  "nexia-bridge": HeartHandshake,
};

const sizes = {
  sm: { box: "size-10 rounded-[12px]", icon: 20 },
  md: { box: "size-14 rounded-[17px]", icon: 26 },
  lg: { box: "size-[72px] rounded-[22px]", icon: 34 },
  journey: { box: "size-24 rounded-[26px] sm:size-28 sm:rounded-[30px]", icon: 48 },
};

export function AppMark({ app, size = "md", className }: { app: AppInfo; size?: keyof typeof sizes; className?: string }) {
  const Artwork = app.slug === "angel-talk" ? null : marks[app.slug];

  return (
    <span
      aria-hidden="true"
      className={cx(
        "relative grid shrink-0 place-items-center text-white ring-1 ring-black/5 shadow-[0_8px_18px_-9px_var(--mark),inset_0_1px_0_rgb(255_255_255/0.45)]",
        sizes[size].box,
        className
      )}
      style={
        {
          "--mark": app.accent,
          background: Artwork ? `linear-gradient(150deg, color-mix(in srgb, ${app.accent} 70%, white), ${app.accent} 45%, color-mix(in srgb, ${app.accent} 75%, black))` : "#fcf8e9",
        } as React.CSSProperties
      }
    >
      {Artwork ? (
        <Artwork size={sizes[size].icon} strokeWidth={1.9} />
      ) : (
        <Image
          src="/angel-talk-logo.webp"
          alt=""
          width={256}
          height={256}
          className="size-full rounded-[inherit] object-contain"
          unoptimized
        />

      )}
    </span>
  );
}
