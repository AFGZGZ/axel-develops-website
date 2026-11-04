import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

type OrbiterProps = {
  radius: number;
  speed: number;
  phase: number;
  rotation: [number, number, number];
  size: number;
};

function OrbitalRing({
  radius,
  rotation,
}: {
  radius: number;
  rotation: [number, number, number];
}) {
  return (
    <mesh rotation={rotation}>
      <torusGeometry args={[radius, 0.006, 8, 160]} />
      <meshStandardMaterial color="#999999" roughness={0.8} metalness={0.25} />
    </mesh>
  );
}

function Orbiter({ radius, speed, phase, rotation, size }: OrbiterProps) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!ref.current) return;

    const t = clock.elapsedTime * speed + phase;

    ref.current.position.set(Math.cos(t) * radius, 0, Math.sin(t) * radius);
  });

  return (
    <group rotation={rotation}>
      <mesh ref={ref}>
        <sphereGeometry args={[size, 32, 32]} />
        <meshStandardMaterial
          color="#e5e5e5"
          roughness={0.25}
          metalness={0.65}
        />
      </mesh>
    </group>
  );
}

function CentralSphere() {
  const ref = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!ref.current) return;

    ref.current.rotation.y = clock.elapsedTime * 0.12;
  });

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.48, 64, 64]} />
      <meshStandardMaterial color="#eeeeee" roughness={0.3} metalness={0.25} />
    </mesh>
  );
}

function OrbitalSystem() {
  const systemRef = useRef<THREE.Group>(null);

  useFrame(({ clock, size }) => {
    if (!systemRef.current) return;

    const t = clock.elapsedTime;

    const scale = size.width < 768 ? 0.78 : 1;

    systemRef.current.scale.setScalar(scale);
    systemRef.current.rotation.y = t * 0.07;
    systemRef.current.rotation.x = Math.sin(t * 0.15) * 0.035;
  });

  return (
    <group ref={systemRef}>
      {/* Central object */}
      <CentralSphere />

      {/* Orbital paths */}
      <OrbitalRing radius={1.35} rotation={[0.35, 0, 0.3]} />

      <OrbitalRing radius={1.85} rotation={[1.15, 0.4, 0.15]} />

      <OrbitalRing radius={2.35} rotation={[0.75, 1.1, 0.5]} />

      {/* Orbiting objects */}
      <Orbiter
        radius={1.35}
        speed={0.65}
        phase={0}
        size={0.105}
        rotation={[0.35, 0, 0.3]}
      />

      <Orbiter
        radius={1.85}
        speed={-0.38}
        phase={2.2}
        size={0.14}
        rotation={[1.15, 0.4, 0.15]}
      />

      <Orbiter
        radius={2.35}
        speed={0.25}
        phase={4}
        size={0.09}
        rotation={[0.75, 1.1, 0.5]}
      />
    </group>
  );
}

export default function InfinityScene() {
  return (
    <div className="w-full h-full">
      <Canvas
        camera={{
          position: [0, 0, 7],
          fov: 40,
        }}
        dpr={[1, 1.5]}
        gl={{
          alpha: true,
          antialias: true,
        }}
        style={{
          width: "100%",
          height: "100%",
        }}
      >
        <ambientLight intensity={0.65} />

        <directionalLight position={[3, 4, 5]} intensity={2} />

        <pointLight position={[-3, -2, -3]} intensity={1} />

        <OrbitalSystem />
      </Canvas>
    </div>
  );
}
