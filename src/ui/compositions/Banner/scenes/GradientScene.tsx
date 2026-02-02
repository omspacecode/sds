import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Mesh } from "three";

export function GradientScene() {
  const meshRef = useRef<Mesh>(null);
  const { camera } = useThree();

  useEffect(() => {
    camera.position.z = 5;
  }, [camera]);

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.0003;
      meshRef.current.rotation.y += 0.0005;
    }
  });

  return (
    <>
      <ambientLight intensity={0.6} />
      <pointLight position={[10, 10, 10]} intensity={0.8} />
      <pointLight position={[-10, -10, 10]} intensity={0.6} color="#8b5cf6" />

      <mesh ref={meshRef}>
        <icosahedronGeometry args={[3, 4]} />
        <meshPhongMaterial
          color="#6366f1"
          emissive="#4f46e5"
          wireframe={false}
          shininess={100}
        />
      </mesh>
    </>
  );
}
