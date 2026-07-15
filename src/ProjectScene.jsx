import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Line, RoundedBox, Text } from '@react-three/drei'
import { useRef } from 'react'

function InsuranceObject(){
  const root=useRef(); useFrame((_,d)=>{root.current.rotation.y+=d*.12})
  return <group ref={root} rotation={[.08,-.25,0]}>
    <Float speed={1.3} floatIntensity={.18} rotationIntensity={.08}><group>
      <mesh><cylinderGeometry args={[1.05,1.05,.22,6]}/><meshPhysicalMaterial color="#78e7ba" roughness={.25} metalness={.55}/></mesh>
      <mesh position={[0,0,.2]}><circleGeometry args={[.76,6]}/><meshPhysicalMaterial color="#10231f" roughness={.3}/></mesh>
      <mesh position={[0,.08,.25]}><boxGeometry args={[.22,.85,.08]}/><meshBasicMaterial color="#78e7ba"/></mesh><mesh position={[0,.08,.25]}><boxGeometry args={[.82,.22,.08]}/><meshBasicMaterial color="#78e7ba"/></mesh>
    </group></Float>
    <group position={[-1.55,-.85,-.1]} rotation={[0,.25,-.12]}><RoundedBox args={[1.05,1.35,.12]} radius={.08}><meshPhysicalMaterial color="#dfe9e3" roughness={.45}/></RoundedBox>{[.35,.08,-.19,-.46].map((y,i)=><mesh key={y} position={[.03,y,.08]}><boxGeometry args={[i===0?.62:.76,.055,.025]}/><meshBasicMaterial color={i===0?'#3d7664':'#819990'}/></mesh>)}</group>
    {[[-1.6,1.15],[1.6,1.05],[1.65,-1.1]].map((p,i)=><group key={i} position={[p[0],p[1],0]}><mesh><cylinderGeometry args={[.35,.35,.11,32]}/><meshPhysicalMaterial color="#f3b861" metalness={.7} roughness={.22}/></mesh><Text position={[0,0,.07]} fontSize={.22} color="#38240a">$</Text></group>)}
    <Line points={[[-1.35,1,0],[0,0,0],[1.35,1,0]]} color="#78e7ba" transparent opacity={.42}/>
  </group>
}

function MobilityObject(){
  const car=useRef(); useFrame((state)=>{const t=state.clock.elapsedTime*.45;car.current.position.x=Math.sin(t)*1.7;car.current.position.z=Math.cos(t)*.35;car.current.rotation.y=Math.cos(t)})
  return <group rotation={[-.38,-.1,0]}>
    <mesh><cylinderGeometry args={[2.45,2.45,.12,64]}/><meshPhysicalMaterial color="#142622" roughness={.65} metalness={.2}/></mesh>
    {[0,.55,-.55].map((z,i)=><mesh key={z} position={[0,.09,z]} rotation={[-Math.PI/2,0,i===0?.15:-.12]}><planeGeometry args={[4.4,.14]}/><meshBasicMaterial color={i===0?'#6dd6ff':'#365b52'}/></mesh>)}
    {[[-1.45,.8],[1.35,.85],[-1.3,-.95],[1.2,-.8]].map((p,i)=><group key={i} position={[p[0],.3,p[1]]}><mesh><sphereGeometry args={[.18,16,16]}/><meshBasicMaterial color={i%2?'#f3b861':'#78e7ba'}/></mesh><mesh position={[0,.42,0]}><coneGeometry args={[.25,.55,20]}/><meshPhysicalMaterial color={i%2?'#f3b861':'#78e7ba'} roughness={.3}/></mesh></group>)}
    <group ref={car} position={[0,.38,0]}><RoundedBox args={[.78,.25,.42]} radius={.1}><meshPhysicalMaterial color="#f3b861" metalness={.5} roughness={.25}/></RoundedBox><mesh position={[0,.2,0]}><boxGeometry args={[.4,.2,.34]}/><meshPhysicalMaterial color="#6dd6ff" metalness={.25}/></mesh></group>
  </group>
}

export default function ProjectScene({type}){return <Canvas camera={{position:[0,1,6.3],fov:40}} dpr={[1,1.45]} gl={{antialias:true,alpha:true}}><ambientLight intensity={1.6}/><pointLight position={[3,4,5]} intensity={28} color={type==='insurance'?'#78e7ba':'#6dd6ff'}/><pointLight position={[-3,-2,3]} intensity={15} color="#f3b861"/>{type==='insurance'?<InsuranceObject/>:<MobilityObject/>}</Canvas>}
