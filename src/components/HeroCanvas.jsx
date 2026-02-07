import { Line } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

const nodeColor = "#1b2b3f";
const accent = "#4aa8ff";

const DataFlow = ({ reduceMotion, lowPower }) => {
  const group = useRef();
  const packets = useRef([]);

  const { nodes, paths, packetCount } = useMemo(() => {
    const baseNodes = [
      new THREE.Vector3(-1.4, 0.6, 0),
      new THREE.Vector3(-0.6, -0.2, 0.3),
      new THREE.Vector3(0.2, 0.8, -0.2),
      new THREE.Vector3(0.9, -0.4, 0.4),
      new THREE.Vector3(1.5, 0.3, -0.1)
    ];
    const curves = [
      new THREE.CatmullRomCurve3([baseNodes[0], baseNodes[1], baseNodes[2]]),
      new THREE.CatmullRomCurve3([baseNodes[1], baseNodes[3], baseNodes[4]]),
      new THREE.CatmullRomCurve3([baseNodes[2], baseNodes[3]]),
      new THREE.CatmullRomCurve3([baseNodes[0], baseNodes[2], baseNodes[4]])
    ];
    return {
      nodes: baseNodes,
      paths: curves,
      packetCount: lowPower ? 4 : 7
    };
  }, [lowPower]);

  useFrame((state) => {
    if (reduceMotion || !group.current) return;
    const t = state.clock.getElapsedTime();
    group.current.rotation.y = Math.sin(t * 0.2) * 0.2;
    group.current.rotation.x = Math.cos(t * 0.15) * 0.08;

    packets.current.forEach((packet, index) => {
      const curve = paths[index % paths.length];
      const speed = 0.08 + (index % 3) * 0.02;
      const progress = (t * speed + index * 0.12) % 1;
      const point = curve.getPointAt(progress);
      if (packet) {
        packet.position.set(point.x, point.y, point.z);
      }
    });
  });

  return (
    <group ref={group}>
      {paths.map((path, index) => (
        <Line
          key={`path-${index}`}
          points={path.getPoints(40)}
          color="#244362"
          lineWidth={lowPower ? 0.5 : 1.2}
        />
      ))}
      {nodes.map((node, index) => (
        <mesh key={`node-${index}`} position={node}>
          <sphereGeometry args={[0.18, 24, 24]} />
          <meshStandardMaterial color={nodeColor} emissive={accent} emissiveIntensity={0.2} />
        </mesh>
      ))}
      {new Array(packetCount).fill(0).map((_, index) => (
        <mesh
          key={`packet-${index}`}
          ref={(el) => {
            packets.current[index] = el;
          }}
        >
          <sphereGeometry args={[0.06, 16, 16]} />
          <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.6} />
        </mesh>
      ))}
    </group>
  );
};

const CameraRig = ({ reduceMotion }) => {
  const { camera } = useThree();

  useFrame((state) => {
    if (reduceMotion) return;
    const t = state.clock.getElapsedTime();
    camera.position.x = Math.sin(t * 0.18) * 0.15;
    camera.position.y = 1.1 + Math.cos(t * 0.2) * 0.08;
    camera.position.z = 4;
    camera.lookAt(0, 0, 0);
  });

  return null;
};

const HeroCanvas = ({ reduceMotion = false, lowPower = false }) => {
  const shouldReduce = reduceMotion || lowPower;

  return (
    <div className="h-[280px] w-full">
      <Canvas
        camera={{ position: [0, 1.1, 4], fov: 45 }}
        dpr={lowPower ? [1, 1] : [1, 1.5]}
        frameloop={shouldReduce ? "demand" : "always"}
      >
        <color attach="background" args={["#0a0c14"]} />
        <ambientLight intensity={0.55} />
        <directionalLight position={[3, 4, 2]} intensity={1.1} />
        <pointLight position={[-3, 1, 3]} intensity={0.6} color={accent} />
        <DataFlow reduceMotion={shouldReduce} lowPower={lowPower} />
        <CameraRig reduceMotion={shouldReduce} />
      </Canvas>
    </div>
  );
};

export default HeroCanvas;
