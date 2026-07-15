"use client";

import { Float } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

type Point = [number, number, number];

const systemPositions: Point[] = [
  [0, 0, 0], [-2.7, 1.55, -0.2], [2.75, 1.3, -0.5],
  [-2.55, -1.65, 0.1], [2.55, -1.5, 0.3], [0, 2.35, -0.7], [0, -2.35, -0.3],
];

const neuralPositions: Point[] = [
  [-2.6, 1.6, 0], [-2.6, 0, 0], [-2.6, -1.6, 0],
  [0, 2.05, 0], [0, 0.7, 0], [0, -0.7, 0], [0, -2.05, 0],
];

const connections = [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6], [1, 5], [2, 5], [3, 6], [4, 6]];

declare global {
  interface Window { __portfolioScrollProgress?: number }
}

function ArchitectureGraph() {
  const group = useRef<THREE.Group>(null);
  const nodes = useRef<THREE.InstancedMesh>(null);
  const material = useRef<THREE.MeshPhysicalMaterial>(null);
  const lineGeometry = useRef<THREE.BufferGeometry>(null);
  const packetRefs = useRef<Array<THREE.Mesh | null>>([]);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const current = useMemo(() => systemPositions.map((point) => new THREE.Vector3(...point)), []);

  useFrame((state, delta) => {
    if (!group.current || !nodes.current) return;
    const pageProgress = Math.min(1, (window.__portfolioScrollProgress ?? 0) * 3.1);
    const morph = THREE.MathUtils.smoothstep(pageProgress, 0.12, 0.72);

    current.forEach((position, index) => {
      const target = neuralPositions[index] ?? neuralPositions[neuralPositions.length - 1];
      position.set(
        THREE.MathUtils.lerp(systemPositions[index][0], target[0], morph),
        THREE.MathUtils.lerp(systemPositions[index][1], target[1], morph),
        THREE.MathUtils.lerp(systemPositions[index][2], target[2], morph),
      );
      dummy.position.copy(position);
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 1.8 + index) * 0.045;
      dummy.scale.setScalar((index === 0 && morph < 0.45 ? 1.24 : 0.82) * pulse);
      dummy.rotation.set(0.36 + index * 0.08, state.clock.elapsedTime * 0.08 + index, 0.28);
      dummy.updateMatrix();
      nodes.current?.setMatrixAt(index, dummy.matrix);
    });
    nodes.current.instanceMatrix.needsUpdate = true;

    const linePositions = lineGeometry.current?.getAttribute("position") as THREE.BufferAttribute | undefined;
    if (linePositions) {
      connections.forEach(([from, to], index) => {
        linePositions.setXYZ(index * 2, current[from].x, current[from].y, current[from].z);
        linePositions.setXYZ(index * 2 + 1, current[to].x, current[to].y, current[to].z);
      });
      linePositions.needsUpdate = true;
    }

    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, state.pointer.x * 0.12 + morph * 0.22, 0.035);
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -state.pointer.y * 0.07 - morph * 0.08, 0.035);
    group.current.rotation.z += delta * (0.012 + (1 - morph) * 0.01);
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, morph * 0.9, 0.025);
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, 8.1 - morph * 0.7, 0.025);
    state.camera.lookAt(0, 0, 0);

    if (material.current) {
      material.current.emissiveIntensity = THREE.MathUtils.lerp(0.28, 0.48, morph);
    }
    packetRefs.current.forEach((packet, index) => {
      if (!packet) return;
      const [from, to] = connections[index];
      const t = (state.clock.elapsedTime * 0.18 + index * 0.13) % 1;
      packet.position.lerpVectors(current[from], current[to], t);
    });
  });

  return <Float speed={0.75} rotationIntensity={0.08} floatIntensity={0.18}>
    <group ref={group}>
      <lineSegments>
        <bufferGeometry ref={lineGeometry}>
          <bufferAttribute attach="attributes-position" args={[new Float32Array(connections.length * 2 * 3), 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#78e7ba" transparent opacity={0.34} />
      </lineSegments>
      {connections.map(([from, to], index) => <group key={`${from}-${to}`}>
        <mesh ref={(node) => { packetRefs.current[index] = node; }}>
          <sphereGeometry args={[0.052, 10, 10]} />
          <meshBasicMaterial color={index % 3 === 0 ? "#f3b861" : "#78e7ba"} toneMapped={false} />
        </mesh>
      </group>)}
      <instancedMesh ref={nodes} args={[undefined, undefined, systemPositions.length]}>
        <icosahedronGeometry args={[0.34, 1]} />
        <meshPhysicalMaterial ref={material} color="#10251f" emissive="#78e7ba" emissiveIntensity={0.28} metalness={0.68} roughness={0.2} clearcoat={0.75} />
      </instancedMesh>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.22, 0.012, 6, 96]} />
        <meshBasicMaterial color="#f3b861" transparent opacity={0.2} />
      </mesh>
    </group>
  </Float>;
}

export default function SystemsToAiScene() {
  return <Canvas
    dpr={[1, 1.4]}
    camera={{ position: [0, 0, 8.1], fov: 43 }}
    gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
  >
    <ambientLight intensity={1.25} />
    <pointLight position={[4, 5, 4]} intensity={17} color="#78e7ba" />
    <pointLight position={[-4, -3, 3]} intensity={11} color="#f3b861" />
    <ArchitectureGraph />
  </Canvas>;
}
