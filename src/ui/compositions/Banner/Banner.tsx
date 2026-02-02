import clsx from "clsx";
import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { SimpleScene } from "./scenes/SimpleScene";
import { GradientScene } from "./scenes/GradientScene";
import { AnimatedShapesScene } from "./scenes/AnimatedShapesScene";
import { ParticlesScene } from "./scenes/ParticlesScene";
import "./banner.css";

export type BannerVariant = "gradient" | "animated-shapes" | "particles";

export interface BannerProps {
  variant?: BannerVariant;
  height?: "small" | "medium" | "large";
  className?: string;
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
}: BannerProps) {
  return (
    <section className={clsx("banner", `banner-${height}`, className)}>
      <Canvas
        camera={{ position: [0, 0, 5], fov: 50, aspect: window.innerWidth / window.innerHeight }}
        gl={{ antialias: true, alpha: true }}
      >
        <Suspense fallback={null}>
          <SceneLoader variant={variant} />
        </Suspense>
      </Canvas>
    </section>
  );
}
