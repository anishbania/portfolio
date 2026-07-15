import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, RoundedBox, Text } from '@react-three/drei'
import { useMemo, useRef } from 'react'

const windows = Array.from({ length: 18 }, (_, i) => ({ x: -2.25 + (i % 6) * .9, y: .55 + Math.floor(i / 6) * .72 }))

const neighborhood = [
  [-5.2, -3.55, 1.35, .65, .75, '#d9d1bf'], [-3.35, -3.65, 1.15, .75, .5, '#e3d8c1'],
  [-1.55, -3.65, 1.05, .7, .65, '#cdbb9c'], [1.8, -3.7, 1.4, .7, .8, '#e1d5bd'],
  [3.7, -3.55, 1.15, .85, .55, '#d6cab4'], [5.35, -3.35, 1.25, .8, .7, '#e5d8bd'],
  [-5.35, .3, 1.15, 1.2, .75, '#d7cbb7'], [-5.1, 2.2, 1.45, .8, 1.05, '#e1d7c5'],
  [-3.2, 2.55, 1.2, .75, .65, '#cdbb9f'], [3.75, 2.35, 1.45, 1.1, .85, '#ddd2c0'],
  [5.4, 1.75, 1.05, .75, .65, '#cfbea4'], [5.1, .05, 1.45, .85, 1.1, '#e1d5be'],
]

const trees = [[-6, -2.5], [-4.5, -2.35], [-2.4, -2.4], [.8, -2.5], [2.7, -2.45], [4.6, -2.4], [6.05, -1.8], [-6, 1.4], [-4.2, 1.45], [3, 1.65], [6, 2.7], [-1.7, 3.05], [1.1, 3.1]]

function Road({ position, size, rotation = 0 }) {
  const count = Math.floor(size[0] / .65)
  return <group position={position} rotation={[0, rotation, 0]}>
    <mesh receiveShadow><boxGeometry args={[size[0], .035, size[1]]} /><meshStandardMaterial color="#394441" roughness={.96} /></mesh>
    {Array.from({ length: count }, (_, i) => <mesh key={i} position={[-size[0] / 2 + .42 + i * .68, .024, 0]}>
      <boxGeometry args={[.34, .012, .022]} /><meshStandardMaterial color="#e3d49c" /></mesh>
    )}
    <mesh position={[0, .023, size[1] / 2 - .06]}><boxGeometry args={[size[0], .01, .022]} /><meshStandardMaterial color="#dce3dc" /></mesh>
    <mesh position={[0, .023, -size[1] / 2 + .06]}><boxGeometry args={[size[0], .01, .022]} /><meshStandardMaterial color="#dce3dc" /></mesh>
  </group>
}

function CityBlock({ item, index }) {
  const [x, z, w, d, h, color] = item
  return <group position={[x, .18, z]} rotation={[0, index % 2 ? .05 : -.04, 0]}>
    <RoundedBox args={[w, h, d]} radius={.035} smoothness={2} position={[0, h / 2, 0]} castShadow receiveShadow>
      <meshStandardMaterial color={color} roughness={.88} />
    </RoundedBox>
    <mesh position={[0, h + .03, 0]} castShadow><boxGeometry args={[w * .82, .08, d * .82]} /><meshStandardMaterial color="#b8aa92" roughness={.9} /></mesh>
    {[-.24, .24].map((offset, i) => <mesh key={i} position={[offset * w, h * .57, d / 2 + .006]}>
      <boxGeometry args={[w * .16, h * .22, .018]} /><meshStandardMaterial color="#537475" metalness={.15} roughness={.38} />
    </mesh>)}
  </group>
}

function Tree({ position, index }) {
  return <group position={[position[0], .2, position[1]]} scale={.8 + (index % 3) * .09}>
    <mesh position={[0, .25, 0]} castShadow><cylinderGeometry args={[.035, .05, .5, 8]} /><meshStandardMaterial color="#665543" /></mesh>
    <mesh position={[0, .62, 0]} castShadow><icosahedronGeometry args={[.25, 1]} /><meshStandardMaterial color={index % 2 ? '#46725c' : '#365f4f'} roughness={.95} /></mesh>
  </group>
}

function MapPin() {
  const pin = useRef()
  useFrame(state => {
    if (pin.current) pin.current.position.y = 3.92 + Math.sin(state.clock.elapsedTime * 2.2) * .1
  })
  return <group ref={pin} position={[0, 3.92, .1]}>
    <mesh rotation={[Math.PI / 2, 0, 0]} castShadow><torusGeometry args={[.22, .075, 14, 40]} /><meshStandardMaterial color="#e94e3d" emissive="#8b1009" emissiveIntensity={.45} /></mesh>
    <mesh position={[0, -.28, 0]} rotation={[0, 0, Math.PI / 4]}><boxGeometry args={[.13, .55, .13]} /><meshStandardMaterial color="#e94e3d" /></mesh>
    <pointLight intensity={2.5} distance={2.3} color="#ff6b55" />
  </group>
}

function Campus() {
  const group = useRef()
  const blocks = useMemo(() => neighborhood, [])

  useFrame(state => {
    if (group.current) group.current.position.y = Math.sin(state.clock.elapsedTime * .65) * .018 - .72
  })

  return <group ref={group} rotation={[0, -.28, 0]}>
    <RoundedBox args={[14.4, .24, 8.6]} radius={.18} smoothness={3} position={[0, 0, 0]} receiveShadow>
      <meshStandardMaterial color="#799071" roughness={.97} />
    </RoundedBox>
    <mesh position={[0, .14, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[13.7, 7.9, 16, 10]} /><meshStandardMaterial color="#8da07d" roughness={1} /></mesh>

    <Road position={[0, .18, -2.55]} size={[13.8, .72]} />
    <Road position={[2.75, .19, .15]} size={[8.1, .62]} rotation={Math.PI / 2} />
    <Road position={[-4.25, .19, 1.1]} size={[5.8, .52]} rotation={Math.PI / 2} />
    <mesh position={[0, .205, -2.02]}><boxGeometry args={[4.7, .035, .32]} /><meshStandardMaterial color="#c7c3b6" roughness={1} /></mesh>

    {blocks.map((item, i) => <CityBlock key={i} item={item} index={i} />)}
    {trees.map((position, i) => <Tree key={i} position={position} index={i} />)}

    <group position={[-.55, .82, -.2]}>
      <mesh position={[0, -.59, 0]} receiveShadow><boxGeometry args={[6.65, .12, 3.55]} /><meshStandardMaterial color="#bfc1ba" roughness={.92} /></mesh>
      <RoundedBox args={[5.8, 2.75, 1.35]} radius={.06} smoothness={2} castShadow><meshStandardMaterial color="#eeeDE7" roughness={.72} /></RoundedBox>
      <mesh position={[-2.25, 0, .69]}><boxGeometry args={[1.25, 2.72, .05]} /><meshStandardMaterial color="#c89d55" roughness={.9} /></mesh>
      {windows.map((w, i) => <group key={i} position={[w.x, w.y - .78, .73]}><mesh><boxGeometry args={[.5, .38, .045]} /><meshStandardMaterial color="#18323d" roughness={.3} metalness={.25} /></mesh><mesh position={[0, -.245, .01]}><boxGeometry args={[.62, .06, .055]} /><meshStandardMaterial color="#4385a4" /></mesh></group>)}
      <mesh position={[1.8, -.7, .76]}><boxGeometry args={[.75, 1.15, .09]} /><meshStandardMaterial color="#17313b" /></mesh>
      <mesh position={[-2.25, 1.7, .72]}><boxGeometry args={[1.9, .42, .1]} /><meshStandardMaterial color="#f4f1e9" /></mesh>
      <Text position={[-2.25, 1.7, .79]} fontSize={.19} color="#123f6a" anchorX="center" anchorY="middle">SAMRIDDHI COLLEGE</Text>
      <Text position={[-2.25, 1.48, .78]} fontSize={.09} color="#7a2c26" anchorX="center" anchorY="middle">B.Sc. CSIT  |  BCA  |  BBS  |  BSW</Text>
      <mesh position={[0, 2.02, 0]}><boxGeometry args={[6.1, .12, 1.55]} /><meshStandardMaterial color="#f4f3ec" /></mesh>
      <group position={[2.35, -.35, -1.15]}><RoundedBox args={[1.75, 2.05, 1.15]} radius={.05}><meshStandardMaterial color="#f5f5ef" /></RoundedBox>{[0, .65, 1.3].map((x, i) => <mesh key={i} position={[-.65 + x, .28, .59]}><boxGeometry args={[.38, .38, .04]} /><meshStandardMaterial color="#23434f" /></mesh>)}</group>
      <group position={[-1.4, -.65, 1.3]}><mesh position={[0, 1.1, 0]}><cylinderGeometry args={[.035, .035, 2.2, 12]} /><meshStandardMaterial color="#d8d8d1" /></mesh><mesh position={[0, 2.05, 0]} rotation={[0, 0, -.15]}><torusGeometry args={[.35, .025, 12, 36]} /><meshStandardMaterial color="#d65b4d" /></mesh><mesh position={[0, 1.75, 0]}><boxGeometry args={[.65, .75, .03]} /><meshStandardMaterial color="#e9e7dd" wireframe /></mesh></group>
      <mesh position={[0, -.65, 1.7]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[.48, 48]} /><meshStandardMaterial color="#517d7a" /></mesh>
    </group>

    <MapPin />
    <Text position={[0, .34, -3.12]} rotation={[-Math.PI / 2, 0, 0]} fontSize={.24} color="#f4f5ec" anchorX="center">LOKANTHALI ROAD</Text>
  </group>
}

export default function CollegeScene() {
  return <Canvas shadows camera={{ position: [9.7, 7.2, 11.5], fov: 34 }} dpr={[1, 1.55]} gl={{ antialias: true, alpha: true }}>
    <ambientLight intensity={1.55} />
    <hemisphereLight intensity={1.25} color="#dff5ff" groundColor="#5a634c" />
    <directionalLight castShadow position={[5, 10, 7]} intensity={3.4} color="#fff1d2" shadow-mapSize-width={1024} shadow-mapSize-height={1024} />
    <pointLight position={[-6, 3, 5]} intensity={5} color="#78e7ba" />
    <Campus />
    <OrbitControls enablePan={false} enableZoom minDistance={12.5} maxDistance={19} minPolarAngle={Math.PI / 4.5} maxPolarAngle={Math.PI / 2.2} autoRotate autoRotateSpeed={.28} target={[0, .5, 0]} />
  </Canvas>
}
