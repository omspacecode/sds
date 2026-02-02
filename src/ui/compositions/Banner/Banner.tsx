import clsx from "clsx";
import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect, useRef, useState } from "react";
import { lazy } from "react";
import "./banner.css";

export type BannerVariant = "gradient" | "animated-shapes" | "particles";

export interface BannerProps {
  variant?: BannerVariant;
  height?: "small" | "medium" | "large";
  className?: string;
}

const BasicScene = lazy(() =>
  import("./scenes/BasicScene").then((mod) => ({
    default: mod.BasicScene,
  }))
);
const GradientScene = lazy(() =>
  import("./scenes/GradientScene").then((mod) => ({
    default: mod.GradientScene,
  }))
);
const AnimatedShapesScene = lazy(() =>
  import("./scenes/AnimatedShapesScene").then((mod) => ({
    default: mod.AnimatedShapesScene,
  }))
);
const ParticlesScene = lazy(() =>
  import("./scenes/ParticlesScene").then((mod) => ({
    default: mod.ParticlesScene,
  }))
);

function SceneLoader({ variant }: { variant: BannerVariant }) {
  const SceneComponent = (() => {
    switch (variant) {
      case "animated-shapes":
        return AnimatedShapesScene;
      case "particles":
        return ParticlesScene;
      case "gradient":
      default:
        return GradientScene;
    }
  })();

  return <SceneComponent />;
}

export function Banner({
  variant = "gradient",
  height = "medium",
  className,
}: BannerProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <section className={clsx("banner", `banner-${height}`, className)} />
    );
  }

  return (
    <section className={clsx("banner", `banner-${height}`, className)}>
      <Canvas
        gl={{ antialias: true, alpha: true }}
        camera={{ position: [0, 0, 5] }}
      >
        <Suspense fallback={null}>
          <SceneLoader variant={variant} />
        </Suspense>
      </Canvas>
    </section>
  );
}
