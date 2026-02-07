import { Canvas, useFrame } from "@react-three/fiber";
import { Line, Text } from "@react-three/drei";
import { useMemo, useRef } from "react";

const SkillOrb = ({ label, position, color, reduceMotion }) => {
  const ref = useRef();

  useFrame((state) => {
    if (reduceMotion) return;
    if (ref.current) {
      ref.current.rotation.y = state.clock.getElapsedTime() * 0.2;
    }
  });

  return (
    <group ref={ref} position={position}>
      <mesh>
        <sphereGeometry args={[0.35, 32, 32]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.2} />
      </mesh>
      <Text
        position={[0, 0, 0.45]}
        fontSize={0.14}
        color="#e2e8f0"
        anchorX="center"
        anchorY="middle"
      >
        {label}
      </Text>
    </group>
  );
};

const positions = [
  [-1.3, 0.55, 0.1],
  [0.9, 0.7, 0.2],
  [-0.5, -0.4, 0.5],
  [1.15, -0.3, -0.2],
  [0, 1.2, -0.3],
  [-1.05, -0.9, -0.2],
  [0.2, -1.1, 0.1],
  [1.05, 0.1, -0.6]
];

const palette = ["#4aa8ff", "#2f86d7", "#86c7ff", "#6fb8ff", "#1f5fa3", "#5fa6e8"];

const links = [
  [positions[0], positions[2]],
  [positions[2], positions[6]],
  [positions[4], positions[1]],
  [positions[1], positions[3]],
  [positions[0], positions[4]]
];

const SkillsCanvas = ({ nodes = [], reduceMotion = false }) => {
  const orbs = useMemo(() => {
    const normalized = nodes.length ? nodes : ["Python", "C++", "Java", "ML", "Azure", "SQL"];
    return normalized.map((label, index) => ({
      label,
      color: palette[index % palette.length],
      position: positions[index % positions.length]
    }));
  }, [nodes]);

  return (
    <div className="h-[280px] w-full">
      <Canvas
        camera={{ position: [0, 0, 3.5], fov: 50 }}
        dpr={[1, 1.5]}
        frameloop={reduceMotion ? "demand" : "always"}
      >
        <color attach="background" args={["#0b1020"]} />
        <ambientLight intensity={0.7} />
        <directionalLight position={[3, 4, 2]} intensity={1.1} />
        {links.map((points, index) => (
          <Line key={`link-${index}`} points={points} color="#223a58" lineWidth={0.8} />
        ))}
        {orbs.map((skill) => (
          <SkillOrb key={skill.label} {...skill} reduceMotion={reduceMotion} />
        ))}
      </Canvas>
    </div>
  );
};

export default SkillsCanvas;
