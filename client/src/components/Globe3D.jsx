import React, { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Stars, OrbitControls } from '@react-three/drei'

function Earth() {
  const coreRef = useRef()
  const wireRef = useRef()

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    if (coreRef.current) coreRef.current.rotation.y = t * 0.12
    if (wireRef.current) wireRef.current.rotation.y = t * 0.15
  })

  return (
    <group>
      {/* Core sphere */}
      <mesh ref={coreRef}>
        <sphereGeometry args={[1.4, 64, 64]} />
        <meshPhongMaterial
          color="#0d2444"
          emissive="#0a1628"
          specular="#60a5fa"
          shininess={30}
        />
      </mesh>

      {/* Wireframe overlay */}
      <mesh ref={wireRef}>
        <sphereGeometry args={[1.45, 24, 24]} />
        <meshBasicMaterial color="#38bdf8" wireframe transparent opacity={0.18} />
      </mesh>

      {/* Atmosphere outer glow */}
      <mesh>
        <sphereGeometry args={[1.6, 32, 32]} />
        <meshBasicMaterial color="#06b6d4" transparent opacity={0.04} side={2} />
      </mesh>

      {/* Second atmosphere ring */}
      <mesh>
        <sphereGeometry args={[1.52, 32, 32]} />
        <meshBasicMaterial color="#8b5cf6" transparent opacity={0.06} side={2} />
      </mesh>
    </group>
  )
}

function PulsingMarker({ position, color, delay = 0 }) {
  const ref = useRef()
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() + delay
    const scale = 1 + Math.sin(t * 2.5) * 0.4
    if (ref.current) ref.current.scale.setScalar(scale)
  })
  return (
    <mesh ref={ref} position={position}>
      <sphereGeometry args={[0.045, 8, 8]} />
      <meshBasicMaterial color={color} />
    </mesh>
  )
}

const MARKERS = [
  { pos: [0.8,  0.9,  0.85], color: '#ef4444', delay: 0   },
  { pos: [-0.9, 0.5,  0.78], color: '#f59e0b', delay: 0.4 },
  { pos: [0.5, -0.7,  0.98], color: '#10b981', delay: 0.8 },
  { pos: [-0.7,-0.5,  0.88], color: '#06b6d4', delay: 1.2 },
  { pos: [1.0,  0.1,  0.58], color: '#8b5cf6', delay: 1.6 },
  { pos: [0.2,  1.1,  0.65], color: '#f472b6', delay: 0.2 },
]

export default function Globe3D() {
  return (
    <Canvas camera={{ position: [0, 0, 3.8], fov: 48 }} style={{ background: 'transparent' }}>
      <ambientLight intensity={0.25} />
      <directionalLight position={[5, 3, 5]} intensity={0.9} color="#93c5fd" />
      <pointLight position={[-4, -3, -4]} intensity={0.4} color="#a78bfa" />
      <Stars radius={120} depth={60} count={4000} factor={3} saturation={0.4} fade speed={0.8} />
      <Earth />
      {MARKERS.map((m, i) => (
        <PulsingMarker key={i} position={m.pos} color={m.color} delay={m.delay} />
      ))}
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.4}
        maxPolarAngle={Math.PI * 0.85}
        minPolarAngle={Math.PI * 0.15}
      />
    </Canvas>
  )
}
