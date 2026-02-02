import { useFrame, useThree } from "@react-three/fiber";
import { useRef, useEffect } from "react";
import { Mesh } from "three";

export function BasicScene() {
  const meshRef = useRef<Mesh>(null);
  const { camera } = useThree();

  useEffect(() => {
    camera.position.z = 2;
  }, [camera]);

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.01;
      meshRef.current.rotation.y += 0.01;
    }
  });

  return (
    <>
      <ambientLight intensity={1} />
      <mesh ref={meshRef} scale={1}>
        <boxGeometry args={[1, 1, 1]} />
        <meshBasicMaterial color={0x6366f1} />
      </mesh>
    </>
  );
}
