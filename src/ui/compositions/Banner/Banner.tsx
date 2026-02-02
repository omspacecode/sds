import clsx from "clsx";
import { Section, type SectionProps } from "layout";
import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { GradientScene } from "./scenes/GradientScene";
import { AnimatedShapesScene } from "./scenes/AnimatedShapesScene";
import { ParticlesScene } from "./scenes/ParticlesScene";
import "./banner.css";

export type BannerVariant = "gradient" | "animated-shapes" | "particles";

export interface BannerProps
  extends Omit<SectionProps, "variant" | "padding" | "src"> {
  variant?: BannerVariant;
  height?: "small" | "medium" | "large";
}

function SceneLoader({ variant }: { variant: BannerVariant }) {
  switch (variant) {
    case "animated-shapes":
      return <AnimatedShapesScene />;
    case "particles":
      return <ParticlesScene />;
    case "gradient":
    default:
      return <GradientScene />;
  }
}

export function Banner({
  variant = "gradient",
  height = "medium",
  className,
  ...props
}: BannerProps) {
  return (
    <Section
      className={clsx("banner", `banner-${height}`, className)}
      elementType="section"
      padding="0"
      {...props}
    >
      <div className="banner-canvas-container">
        <Canvas>
          <Suspense fallback={null}>
            <SceneLoader variant={variant} />
          </Suspense>
        </Canvas>
      </div>
    </Section>
  );
}
