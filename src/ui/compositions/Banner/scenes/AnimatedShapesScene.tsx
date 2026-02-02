import { useEffect, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Mesh, Group } from "three";

export function AnimatedShapesScene() {
  const groupRef = useRef<Group>(null);
  const cube1Ref = useRef<Mesh>(null);
  const cube2Ref = useRef<Mesh>(null);
  const sphereRef = useRef<Mesh>(null);
  const { camera } = useThree();

  useEffect(() => {
    camera.position.z = 8;
  }, [camera]);

  useFrame(() => {
    if (cube1Ref.current) {
      cube1Ref.current.rotation.x += 0.005;
      cube1Ref.current.rotation.y += 0.008;
    }

    if (cube2Ref.current) {
      cube2Ref.current.rotation.x -= 0.003;
      cube2Ref.current.rotation.y -= 0.006;
    }

    if (sphereRef.current) {
      sphereRef.current.rotation.y += 0.004;
      sphereRef.current.position.y =
        Math.sin(Date.now() * 0.001) * 1.5;
    }

    if (groupRef.current) {
      groupRef.current.rotation.z += 0.0005;
    }
  });

  return (
    <>
      <ambientLight intensity={0.7} />
      <pointLight position={[5, 5, 10]} intensity={1} />
      <pointLight position={[-5, -5, 10]} intensity={0.8} color="#ec4899" />

      <group ref={groupRef}>
        <mesh ref={cube1Ref} position={[-2.5, 0, 0]}>
          <boxGeometry args={[1.5, 1.5, 1.5]} />
          <meshPhongMaterial color="#06b6d4" emissive="#0891b2" />
        </mesh>

        <mesh ref={sphereRef} position={[0, 0, 0]}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshPhongMaterial color="#8b5cf6" emissive="#7c3aed" />
        </mesh>

        <mesh ref={cube2Ref} position={[2.5, 0, 0]}>
          <boxGeometry args={[1.5, 1.5, 1.5]} />
          <meshPhongMaterial color="#ec4899" emissive="#be185d" />
        </mesh>
      </group>
    </>
  );
}
