import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface HumanoidProps {
  exercise: string;
}

function Humanoid({ exercise }: HumanoidProps) {
  const groupRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  const leftLegRef = useRef<THREE.Group>(null);
  const rightLegRef = useRef<THREE.Group>(null);

  const material = useMemo(
    () => new THREE.MeshStandardMaterial({ color: "#f59e0b", metalness: 0.3, roughness: 0.6 }),
    []
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    
    if (exercise.toLowerCase().includes("squat")) {
      if (groupRef.current) {
        groupRef.current.position.y = Math.sin(t * 2) * 0.3 - 0.15;
      }
      if (leftLegRef.current) leftLegRef.current.rotation.x = Math.sin(t * 2) * 0.4;
      if (rightLegRef.current) rightLegRef.current.rotation.x = Math.sin(t * 2) * 0.4;
    } else if (exercise.toLowerCase().includes("press") || exercise.toLowerCase().includes("bench")) {
      if (leftArmRef.current) leftArmRef.current.rotation.x = Math.sin(t * 2.5) * 0.8 - 2.5;
      if (rightArmRef.current) rightArmRef.current.rotation.x = Math.sin(t * 2.5) * 0.8 - 2.5;
    } else if (exercise.toLowerCase().includes("curl")) {
      if (leftArmRef.current) leftArmRef.current.rotation.x = Math.sin(t * 3) * 0.7;
      if (rightArmRef.current) rightArmRef.current.rotation.x = Math.sin(t * 3 + Math.PI) * 0.7;
    } else if (exercise.toLowerCase().includes("deadlift")) {
      if (groupRef.current) {
        groupRef.current.rotation.x = Math.sin(t * 1.5) * 0.3;
        groupRef.current.position.y = Math.sin(t * 1.5) * 0.2 - 0.1;
      }
    } else if (exercise.toLowerCase().includes("lunge")) {
      if (leftLegRef.current) leftLegRef.current.rotation.x = Math.sin(t * 2) * 0.6;
      if (rightLegRef.current) rightLegRef.current.rotation.x = -Math.sin(t * 2) * 0.3;
    } else {
      // Generic movement
      if (leftArmRef.current) leftArmRef.current.rotation.x = Math.sin(t * 2) * 0.5;
      if (rightArmRef.current) rightArmRef.current.rotation.x = -Math.sin(t * 2) * 0.5;
    }
  });

  return (
    <group ref={groupRef} scale={0.8}>
      {/* Head */}
      <mesh position={[0, 2.1, 0]} material={material}>
        <sphereGeometry args={[0.25, 16, 16]} />
      </mesh>

      {/* Torso */}
      <mesh position={[0, 1.3, 0]} material={material}>
        <boxGeometry args={[0.7, 1, 0.35]} />
      </mesh>

      {/* Left Arm */}
      <group ref={leftArmRef} position={[-0.5, 1.7, 0]}>
        <mesh position={[0, -0.35, 0]} material={material}>
          <capsuleGeometry args={[0.08, 0.5, 8, 16]} />
        </mesh>
        <mesh position={[0, -0.8, 0]} material={material}>
          <capsuleGeometry args={[0.07, 0.4, 8, 16]} />
        </mesh>
      </group>

      {/* Right Arm */}
      <group ref={rightArmRef} position={[0.5, 1.7, 0]}>
        <mesh position={[0, -0.35, 0]} material={material}>
          <capsuleGeometry args={[0.08, 0.5, 8, 16]} />
        </mesh>
        <mesh position={[0, -0.8, 0]} material={material}>
          <capsuleGeometry args={[0.07, 0.4, 8, 16]} />
        </mesh>
      </group>

      {/* Left Leg */}
      <group ref={leftLegRef} position={[-0.18, 0.75, 0]}>
        <mesh position={[0, -0.35, 0]} material={material}>
          <capsuleGeometry args={[0.1, 0.5, 8, 16]} />
        </mesh>
        <mesh position={[0, -0.85, 0]} material={material}>
          <capsuleGeometry args={[0.08, 0.5, 8, 16]} />
        </mesh>
      </group>

      {/* Right Leg */}
      <group ref={rightLegRef} position={[0.18, 0.75, 0]}>
        <mesh position={[0, -0.35, 0]} material={material}>
          <capsuleGeometry args={[0.1, 0.5, 8, 16]} />
        </mesh>
        <mesh position={[0, -0.85, 0]} material={material}>
          <capsuleGeometry args={[0.08, 0.5, 8, 16]} />
        </mesh>
      </group>
    </group>
  );
}

interface ExerciseModelProps {
  exercise: string;
  className?: string;
}

const ExerciseModel = ({ exercise, className = "" }: ExerciseModelProps) => {
  return (
    <div className={`w-full h-64 rounded-xl overflow-hidden bg-secondary/50 border border-border ${className}`}>
      <Canvas camera={{ position: [0, 1.5, 4], fov: 40 }}>
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 5, 5]} intensity={0.8} />
        <pointLight position={[-3, 3, 2]} intensity={0.5} color="#f59e0b" />
        <Humanoid exercise={exercise} />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={1} />
      </Canvas>
    </div>
  );
};

export default ExerciseModel;
