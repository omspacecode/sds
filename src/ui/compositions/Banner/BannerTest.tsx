import clsx from "clsx";
import "./banner.css";

export interface BannerTestProps {
  height?: "small" | "medium" | "large";
  className?: string;
}

export function BannerTest({
  height = "medium",
  className,
}: BannerTestProps) {
  return (
    <section
      className={clsx("banner", `banner-${height}`, className)}
      style={{ background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)" }}
    />
  );
}
