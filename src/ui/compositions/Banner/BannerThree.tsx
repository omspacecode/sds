import clsx from "clsx";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import "./banner.css";

export type BannerVariant = "gradient" | "animated-shapes" | "particles";

export interface BannerProps {
  variant?: BannerVariant;
  height?: "small" | "medium" | "large";
  className?: string;
}

function createGradientScene(scene: THREE.Scene, camera: THREE.Camera) {
  const geometry = new THREE.IcosahedronGeometry(3, 4);
  const material = new THREE.MeshPhongMaterial({
    color: 0x6366f1,
    emissive: 0x4f46e5,
  });
  const mesh = new THREE.Mesh(geometry, material);
  scene.add(mesh);

  const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
  scene.add(ambientLight);

  const light1 = new THREE.PointLight(0xffffff, 0.8);
  light1.position.set(10, 10, 10);
  scene.add(light1);

  const light2 = new THREE.PointLight(0x8b5cf6, 0.6);
  light2.position.set(-10, -10, 10);
  scene.add(light2);

  return { mesh, dispose: () => geometry.dispose() };
}

function createAnimatedShapesScene(
  scene: THREE.Scene,
  camera: THREE.Camera
) {
  const group = new THREE.Group();
  scene.add(group);

  const cubeGeometry = new THREE.BoxGeometry(1.5, 1.5, 1.5);
  const cube1Material = new THREE.MeshPhongMaterial({
    color: 0x06b6d4,
    emissive: 0x0891b2,
  });
  const cube1 = new THREE.Mesh(cubeGeometry, cube1Material);
  cube1.position.x = -2.5;
  group.add(cube1);

  const sphereGeometry = new THREE.SphereGeometry(1, 32, 32);
  const sphereMaterial = new THREE.MeshPhongMaterial({
    color: 0x8b5cf6,
    emissive: 0x7c3aed,
  });
  const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
  group.add(sphere);

  const cube2Material = new THREE.MeshPhongMaterial({
    color: 0xec4899,
    emissive: 0xbe185d,
  });
  const cube2 = new THREE.Mesh(cubeGeometry, cube2Material);
  cube2.position.x = 2.5;
  group.add(cube2);

  const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
  scene.add(ambientLight);

  const light1 = new THREE.PointLight(0xffffff, 1);
  light1.position.set(5, 5, 10);
  scene.add(light1);

  const light2 = new THREE.PointLight(0xec4899, 0.8);
  light2.position.set(-5, -5, 10);
  scene.add(light2);

  return {
    animate: () => {
      cube1.rotation.x += 0.005;
      cube1.rotation.y += 0.008;
      cube2.rotation.x -= 0.003;
      cube2.rotation.y -= 0.006;
      sphere.rotation.y += 0.004;
      sphere.position.y = Math.sin(Date.now() * 0.001) * 1.5;
      group.rotation.z += 0.0005;
    },
    dispose: () => {
      cubeGeometry.dispose();
      cube1Material.dispose();
      sphereGeometry.dispose();
      sphereMaterial.dispose();
      cube2Material.dispose();
    },
  };
}

function createParticlesScene(scene: THREE.Scene, camera: THREE.Camera) {
  const particleCount = 1000;
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(particleCount * 3);

  for (let i = 0; i < particleCount * 3; i += 3) {
    positions[i] = (Math.random() - 0.5) * 40;
    positions[i + 1] = (Math.random() - 0.5) * 40;
    positions[i + 2] = (Math.random() - 0.5) * 40;
  }

  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

  const material = new THREE.PointsMaterial({
    size: 0.5,
    color: 0x14ae5c,
    sizeAttenuation: true,
    transparent: true,
    opacity: 0.8,
  });

  const particles = new THREE.Points(geometry, material);
  scene.add(particles);

  const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
  scene.add(ambientLight);

  const light = new THREE.PointLight(0xffffff, 0.8);
  light.position.set(10, 10, 10);
  scene.add(light);

  return {
    animate: () => {
      particles.rotation.x += 0.0001;
      particles.rotation.y += 0.0002;

      const pos = geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < pos.length; i += 3) {
        pos[i] += (Math.random() - 0.5) * 0.1;
        pos[i + 1] += (Math.random() - 0.5) * 0.1;
        pos[i + 2] += (Math.random() - 0.5) * 0.1;

        if (Math.abs(pos[i]) > 20) pos[i] *= -1;
        if (Math.abs(pos[i + 1]) > 20) pos[i + 1] *= -1;
        if (Math.abs(pos[i + 2]) > 20) pos[i + 2] *= -1;
      }
      geometry.attributes.position.needsUpdate = true;
    },
    dispose: () => {
      geometry.dispose();
      material.dispose();
    },
  };
}

export function BannerThree({
  variant = "gradient",
  height = "medium",
  className,
}: BannerProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
    camera.position.z = 8;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    let sceneData: any;

    switch (variant) {
      case "animated-shapes":
        sceneData = createAnimatedShapesScene(scene, camera);
        break;
      case "particles":
        sceneData = createParticlesScene(scene, camera);
        break;
      case "gradient":
      default:
        sceneData = createGradientScene(scene, camera);
        break;
    }

    const animate = () => {
      requestAnimationFrame(animate);

      if (sceneData.animate) {
        sceneData.animate();
      } else {
        // For gradient scene
        const mesh = scene.children.find(
          (child) => child instanceof THREE.Mesh
        ) as THREE.Mesh;
        if (mesh) {
          mesh.rotation.x += 0.0003;
          mesh.rotation.y += 0.0005;
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      sceneData.dispose();
      renderer.dispose();
      container.removeChild(renderer.domElement);
    };
  }, [variant]);

  return (
    <section className={clsx("banner", `banner-${height}`, className)}>
      <div
        ref={containerRef}
        style={{
          width: "100%",
          height: "100%",
          position: "relative",
        }}
      />
    </section>
  );
}
