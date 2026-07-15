import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Line, RoundedBox, Sparkles, Text } from '@react-three/drei'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'

function CodeScreen() {
  return <group position={[0, .25, 0]} rotation={[-.05, 0, 0]}>
    <RoundedBox args={[2.55, 1.55, .16]} radius={.12} smoothness={4}><meshPhysicalMaterial color="#10211f" roughness={.22} metalness={.55} /></RoundedBox>
    <mesh position={[0, 0, .09]}><planeGeometry args={[2.25, 1.25]} /><meshBasicMaterial color="#071210" /></mesh>
    <Text position={[-.96, .46, .102]} fontSize={.12} color="#78e7ba" anchorX="left">public class Engineer</Text>
    <Text position={[-.96, .17, .102]} fontSize={.1} color="#dcebe5" anchorX="left">BuildAsync(system);</Text>
    <Text position={[-.96, -.1, .102]} fontSize={.1} color="#6dd6ff" anchorX="left">await ShipToCloud();</Text>
    <Text position={[-.96, -.37, .102]} fontSize={.1} color="#f3b861" anchorX="left">return Reliable;</Text>
    <mesh position={[0, -1.02, .2]} rotation={[-.2, 0, 0]}><boxGeometry args={[2.9, .95, .1]} /><meshPhysicalMaterial color="#1b302c" roughness={.28} metalness={.65} /></mesh>
    <mesh position={[0, -.94, .31]} rotation={[-.2, 0, 0]}><planeGeometry args={[.72, .36]} /><meshBasicMaterial color="#0a1715" /></mesh>
  </group>
}

function Database({ position }) {
  return <group position={position}>{[.2, 0, -.2].map(y => <mesh key={y} position={[0, y, 0]}><cylinderGeometry args={[.42, .42, .16, 32]} /><meshPhysicalMaterial color="#78e7ba" roughness={.25} metalness={.5} /></mesh>)}</group>
}

function ServerRack({ position }) {
  return <group position={position}><RoundedBox args={[.82, 1.45, .58]} radius={.08}><meshPhysicalMaterial color="#172b28" roughness={.3} metalness={.6} /></RoundedBox>{[-.48,-.16,.16,.48].map((y,i)=><group key={y} position={[0,y,.31]}><mesh><boxGeometry args={[.62,.19,.04]} /><meshBasicMaterial color="#0a1413" /></mesh><mesh position={[-.23,0,.03]}><sphereGeometry args={[.035,12,12]} /><meshBasicMaterial color={i%2?'#6dd6ff':'#78e7ba'} /></mesh></group>)}</group>
}

function Cloud({ position }) {
  return <group position={position}>{[[-.3,0,.27],[0,.13,.36],[.34,0,.27],[0,-.15,.42]].map((p,i)=><mesh key={i} position={[p[0],p[1],0]}><sphereGeometry args={[p[2],20,20]} /><meshPhysicalMaterial color="#6dd6ff" roughness={.2} metalness={.15} transparent opacity={.92} /></mesh>)}</group>
}

function Workstation() {
  const root = useRef()
  const targets = useMemo(() => [[-2.6,1.4,0],[2.55,1.35,0],[-2.45,-1.35,.1],[2.5,-1.35,0]],[])
  useFrame((state) => {
    root.current.rotation.y = THREE.MathUtils.lerp(root.current.rotation.y, state.pointer.x * .12, .035)
    root.current.rotation.x = THREE.MathUtils.lerp(root.current.rotation.x, -state.pointer.y * .07, .035)
  })
  return <group ref={root}>
    {targets.map((point,i)=><Line key={i} points={[[0,0,0],point]} color={i%2?'#6dd6ff':'#78e7ba'} lineWidth={.7} transparent opacity={.5} />)}
    <Float speed={1.25} floatIntensity={.22} rotationIntensity={.04}><CodeScreen /></Float>
    <Database position={targets[0]} /><Cloud position={targets[1]} /><ServerRack position={targets[2]} />
    <group position={targets[3]}><mesh rotation={[0,0,.3]}><torusKnotGeometry args={[.32,.075,80,12]} /><meshPhysicalMaterial color="#f3b861" roughness={.2} metalness={.55} /></mesh></group>
    <mesh rotation={[Math.PI/2,0,0]} position={[0,-.1,-.35]}><torusGeometry args={[2.12,.009,8,180]} /><meshBasicMaterial color="#78e7ba" transparent opacity={.22} /></mesh>
  </group>
}

export default function Scene(){return <Canvas camera={{position:[0,.1,8],fov:42}} dpr={[1,1.6]} gl={{antialias:true,alpha:true}}><ambientLight intensity={1.35}/><pointLight position={[4,5,5]} intensity={38} color="#78e7ba"/><pointLight position={[-4,-2,3]} intensity={18} color="#f3b861"/><Sparkles count={42} scale={7} size={1.25} speed={.18} opacity={.28}/><Workstation/></Canvas>}
