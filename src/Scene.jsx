import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Sparkles } from '@react-three/drei'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

function Core() {
  const group = useRef()
  const orb = useRef()
  const nodes = useMemo(() => [
    [-2.2, 1.2, 0], [2.15, 1.45, -0.7], [-1.65, -1.65, -0.4],
    [1.9, -1.35, 0.25], [0.15, 2.35, -1], [0.25, -2.4, -0.8],
  ], [])
  const lineGeometry = useMemo(() => {
    const points = []
    nodes.forEach((node) => {
      points.push(new THREE.Vector3(0, 0, 0), new THREE.Vector3(...node))
    })
    return new THREE.BufferGeometry().setFromPoints(points)
  }, [nodes])

  useFrame((state, delta) => {
    if (!group.current) return
    group.current.rotation.y += delta * 0.08
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, state.pointer.y * 0.12, 0.03)
    group.current.rotation.z = THREE.MathUtils.lerp(group.current.rotation.z, -state.pointer.x * 0.08, 0.03)
    orb.current.rotation.x += delta * 0.16
    orb.current.rotation.y -= delta * 0.12
  })

  return (
    <group ref={group}>
      <Float speed={1.6} rotationIntensity={0.35} floatIntensity={0.5}>
        <mesh ref={orb}>
          <icosahedronGeometry args={[1.06, 2]} />
          <meshPhysicalMaterial color="#90f5ca" roughness={0.16} metalness={0.18} transmission={0.18} wireframe />
        </mesh>
        <mesh rotation={[Math.PI / 2.5, 0.2, 0]}>
          <torusGeometry args={[1.55, 0.012, 8, 160]} />
          <meshBasicMaterial color="#f7bd6d" />
        </mesh>
        <mesh rotation={[-0.45, 0.55, 0.6]}>
          <torusGeometry args={[1.9, 0.008, 8, 160]} />
          <meshBasicMaterial color="#69d9ff" transparent opacity={0.65} />
        </mesh>
        <lineSegments geometry={lineGeometry}>
          <lineBasicMaterial color="#71b99f" transparent opacity={0.32} />
        </lineSegments>
        {nodes.map((position, index) => (
          <mesh position={position} key={index}>
            <sphereGeometry args={[index % 2 ? 0.11 : 0.075, 20, 20]} />
            <meshBasicMaterial color={index % 2 ? '#f7bd6d' : '#72e9bb'} />
          </mesh>
        ))}
      </Float>
    </group>
  )
}

export default function Scene() {
  return (
    <Canvas camera={{ position: [0, 0, 7.2], fov: 42 }} dpr={[1, 1.7]} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={1.4} />
      <pointLight position={[3, 4, 4]} intensity={24} color="#76e4b9" />
      <pointLight position={[-4, -3, 2]} intensity={12} color="#f5b75f" />
      <Sparkles count={55} scale={7} size={1.5} speed={0.22} opacity={0.32} color="#e5fff5" />
      <Core />
    </Canvas>
  )
}
