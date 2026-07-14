import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Html, Line, OrbitControls, RoundedBox } from '@react-three/drei'
import { useRef, useState } from 'react'
import * as THREE from 'three'

export const systemStages = [
  { id: 'contract', short: '01', label: 'API contract', title: 'Clear at the boundary', copy: 'Versioned REST contracts, validation, RBAC, and idempotent webhooks keep integrations predictable and secure.', proof: 'Swagger · JWT/OAuth2 · Stripe', position: [-2.75, 1.25, 0], color: '#78e7ba', shape: 'box' },
  { id: 'domain', short: '02', label: 'Domain core', title: 'Logic that stays testable', copy: 'Clean Architecture and CQRS separate business rules from infrastructure, making change safer and reviews easier.', proof: 'Clean Architecture · xUnit · Moq', position: [0, 0, .2], color: '#e7fff6', shape: 'core' },
  { id: 'data', short: '03', label: 'Data path', title: 'Performance where it matters', copy: 'Dapper, deliberate indexing, caching, and query tuning turn measured bottlenecks into faster production paths.', proof: '25–35% faster hot paths', position: [2.75, 1.25, 0], color: '#f3b861', shape: 'cylinder' },
  { id: 'delivery', short: '04', label: 'Delivery', title: 'Ready for production', copy: 'Containerized services, automated pipelines, structured logs, and distributed tracing make releases observable and repeatable.', proof: 'Docker · Azure · AKS · CI/CD', position: [0, -2.05, -.2], color: '#69d9ff', shape: 'octa' },
]

function StageNode({ stage, active, onSelect }) {
  const ref = useRef()
  useFrame((_, delta) => {
    if (!ref.current) return
    ref.current.rotation.y += delta * (active ? .45 : .16)
    const target = active ? 1.18 : 1
    ref.current.scale.lerp(new THREE.Vector3(target, target, target), .08)
  })
  const events = {
    onClick: (event) => { event.stopPropagation(); onSelect(stage.id) },
    onPointerOver: () => { document.body.style.cursor = 'pointer' },
    onPointerOut: () => { document.body.style.cursor = 'auto' },
  }
  const material = <meshPhysicalMaterial color={stage.color} wireframe={!active} roughness={.25} metalness={.2} emissive={stage.color} emissiveIntensity={active ? .2 : .02} />
  return (
    <group position={stage.position}>
      <Float speed={1.3} floatIntensity={.18} rotationIntensity={.08}>
        {stage.shape === 'box' && <RoundedBox ref={ref} args={[.72, .72, .72]} radius={.12} smoothness={3} {...events}>{material}</RoundedBox>}
        {stage.shape === 'core' && <mesh ref={ref} {...events}><icosahedronGeometry args={[.68, 1]} />{material}</mesh>}
        {stage.shape === 'cylinder' && <mesh ref={ref} {...events}><cylinderGeometry args={[.55, .55, .72, 18]} />{material}</mesh>}
        {stage.shape === 'octa' && <mesh ref={ref} {...events}><octahedronGeometry args={[.68, 0]} />{material}</mesh>}
      </Float>
      <Html center position={[0, -.85, 0]} className={`node-label ${active ? 'active' : ''}`}>
        <span>{stage.short}</span>{stage.label}
      </Html>
    </group>
  )
}

function Architecture({ activeId, onSelect }) {
  const group = useRef()
  useFrame((state) => {
    if (!group.current) return
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, state.pointer.x * .08, .025)
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -state.pointer.y * .04, .025)
  })
  const core = systemStages[1].position
  return (
    <group ref={group}>
      {systemStages.filter(stage => stage.id !== 'domain').map(stage => <Line key={stage.id} points={[core, stage.position]} color={stage.color} lineWidth={activeId === stage.id ? 1.8 : .65} transparent opacity={activeId === stage.id ? .9 : .3} />)}
      {systemStages.map(stage => <StageNode key={stage.id} stage={stage} active={activeId === stage.id} onSelect={onSelect} />)}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -.35]}>
        <torusGeometry args={[1.32, .008, 6, 120]} />
        <meshBasicMaterial color="#78e7ba" transparent opacity={.24} />
      </mesh>
    </group>
  )
}

export default function SystemExplorer() {
  const [activeId, setActiveId] = useState('domain')
  const active = systemStages.find(stage => stage.id === activeId)
  const compact = typeof window !== 'undefined' && window.innerWidth < 600
  return (
    <div className="system-explorer">
      <div className="system-canvas" aria-hidden="true">
        <Canvas camera={{ position: [0, .2, compact ? 9.4 : 7.2], fov: compact ? 46 : 43 }} dpr={[1, 1.55]} gl={{ antialias: true, alpha: true }}>
          <ambientLight intensity={1.1} />
          <pointLight position={[3, 4, 5]} intensity={18} color="#78e7ba" />
          <pointLight position={[-4, -2, 3]} intensity={10} color="#f3b861" />
          <Architecture activeId={activeId} onSelect={setActiveId} />
          <OrbitControls enableZoom={false} enablePan={false} minPolarAngle={Math.PI / 2.5} maxPolarAngle={Math.PI / 1.7} />
        </Canvas>
        <span className="drag-hint">Drag to inspect · Select a node</span>
      </div>
      <div className="system-panel">
        <div className="system-count">System layer / {active.short}</div>
        <h3>{active.title}</h3>
        <p>{active.copy}</p>
        <div className="system-proof">{active.proof}</div>
        <div className="system-tabs" role="tablist" aria-label="System architecture layers">
          {systemStages.map(stage => <button role="tab" aria-selected={activeId === stage.id} className={activeId === stage.id ? 'active' : ''} onClick={() => setActiveId(stage.id)} key={stage.id}><span>{stage.short}</span>{stage.label}</button>)}
        </div>
      </div>
    </div>
  )
}
