import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Points, BufferGeometry, PointsMaterial, Vector3 } from "three";

export function ParticlesScene() {
  const pointsRef = useRef<Points>(null);
  const { camera } = useThree();

  useEffect(() => {
    camera.position.z = 15;

    if (pointsRef.current) {
      const geometry = new BufferGeometry();
      const particleCount = 1000;
      const positions = new Float32Array(particleCount * 3);

      for (let i = 0; i < particleCount * 3; i += 3) {
        positions[i] = (Math.random() - 0.5) * 40;
        positions[i + 1] = (Math.random() - 0.5) * 40;
        positions[i + 2] = (Math.random() - 0.5) * 40;
      }

      geometry.setAttribute(
        "position",
        new (window as any).THREE.BufferAttribute(positions, 3)
      );
      pointsRef.current.geometry = geometry;
    }
  }, [camera]);

  useFrame(() => {
    if (pointsRef.current && pointsRef.current.geometry) {
      const positions = (pointsRef.current.geometry as BufferGeometry).attributes
        .position.array as Float32Array;

      for (let i = 0; i < positions.length; i += 3) {
        positions[i] += (Math.random() - 0.5) * 0.1;
        positions[i + 1] += (Math.random() - 0.5) * 0.1;
        positions[i + 2] += (Math.random() - 0.5) * 0.1;

        if (Math.abs(positions[i]) > 20) positions[i] *= -1;
        if (Math.abs(positions[i + 1]) > 20) positions[i + 1] *= -1;
        if (Math.abs(positions[i + 2]) > 20) positions[i + 2] *= -1;
      }

      (pointsRef.current.geometry as BufferGeometry).attributes.position.needsUpdate = true;
      pointsRef.current.rotation.x += 0.0001;
      pointsRef.current.rotation.y += 0.0002;
    }
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={0.8} />

      <points ref={pointsRef}>
        <bufferGeometry />
        <pointsMaterial
          size={0.5}
          color="#14ae5c"
          sizeAttenuation
          transparent
          opacity={0.8}
        />
      </points>
    </>
  );
}
