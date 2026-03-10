import React, { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'

function BinMesh({ fillLevel = 60 }) {
  const groupRef = useRef()

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.6) * 0.25
    }
  })

  const fill = Math.max(0, Math.min(100, fillLevel))
  const fillH = (fill / 100) * 1.8
  const fillY = -0.9 + fillH / 2
  const fillColor = fill > 70 ? '#ef4444' : fill > 40 ? '#f59e0b' : '#10b981'
  const emissive = fill > 70 ? '#7f1d1d' : fill > 40 ? '#78350f' : '#065f46'

  return (
    <group ref={groupRef}>
      {/* Bin body wireframe shell */}
      <mesh>
        <cylinderGeometry args={[0.72, 0.52, 2, 24, 1, true]} />
        <meshStandardMaterial
          color="#1e3a5f"
          metalness={0.7}
          roughness={0.2}
          transparent
          opacity={0.9}
          wireframe={false}
          side={2}
        />
      </mesh>

      {/* Outer wireframe rings */}
      <mesh>
        <cylinderGeometry args={[0.75, 0.55, 2.05, 16, 4, true]} />
        <meshBasicMaterial color="#38bdf8" wireframe transparent opacity={0.25} />
      </mesh>

      {/* Waste fill */}
      {fill > 0 && (
        <mesh position={[0, fillY, 0]}>
          <cylinderGeometry args={[0.67, 0.5, fillH, 24]} />
          <meshStandardMaterial
            color={fillColor}
            emissive={emissive}
            emissiveIntensity={0.5}
            metalness={0.1}
            roughness={0.6}
            transparent
            opacity={0.92}
          />
        </mesh>
      )}

      {/* Rim */}
      <mesh position={[0, 1.02, 0]}>
        <torusGeometry args={[0.72, 0.05, 8, 24]} />
        <meshStandardMaterial color="#0ea5e9" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Base */}
      <mesh position={[0, -1.02, 0]}>
        <cylinderGeometry args={[0.52, 0.52, 0.06, 24]} />
        <meshStandardMaterial color="#0f172a" metalness={0.5} roughness={0.4} />
      </mesh>
    </group>
  )
}

export default function WasteBin3D({ fillLevel = 60, height = 180 }) {
  return (
    <Canvas
      camera={{ position: [0, 0.2, 3.5], fov: 42 }}
      style={{ background: 'transparent', height }}
    >
      <ambientLight intensity={0.4} />
      <pointLight position={[3, 3, 3]} intensity={1.2} color="#7dd3fc" />
      <pointLight position={[-3, -1, 2]} intensity={0.6} color="#a78bfa" />
      <pointLight position={[0, -3, 0]} intensity={0.3} color="#1e293b" />
      <BinMesh fillLevel={fillLevel} />
    </Canvas>
  )
}
