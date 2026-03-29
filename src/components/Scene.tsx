'use client'

import { useRef, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, Float, MeshTransmissionMaterial, PerspectiveCamera } from '@react-three/drei'
import * as THREE from 'three'

function ScrollCamera() {
  const cameraRef = useRef<THREE.PerspectiveCamera>(null)
  const mouse = useRef({ x: 0, y: 0 })

  // Subvert CSS pointer-events-none by directly hooking into the global DOM listener
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  useFrame(() => {
    if (!cameraRef.current) return
    const scrollY = window.scrollY
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight
    const progress = maxScroll > 0 ? scrollY / maxScroll : 0

    // Cinematic Z-Axis Flight calculations
    const targetZ = 8 - (progress * 70) // Accelerates flying deeply into the void
    
    // Parallax sway reacting to mouse injection natively
    const targetX = mouse.current.x * 1.5
    const targetY = mouse.current.y * 1.5

    // Smooth massive algorithmic interpolation
    cameraRef.current.position.lerp(new THREE.Vector3(targetX, targetY, targetZ), 0.05)
    
    // Slight look down/up and banking based on scroll depth
    cameraRef.current.rotation.x = THREE.MathUtils.lerp(cameraRef.current.rotation.x, progress * -0.15, 0.05)
    cameraRef.current.rotation.z = THREE.MathUtils.lerp(cameraRef.current.rotation.z, mouse.current.x * 0.1, 0.05)
  })

  return <PerspectiveCamera ref={cameraRef} makeDefault position={[0, 0, 8]} fov={45} />
}

export default function Scene() {
  return (
    <div className="fixed inset-0 z-[-1] pointer-events-none bg-[#f8f9fa]">
      <Canvas>
        <ScrollCamera />
        <ambientLight intensity={1.5} />
        <directionalLight position={[10, 20, 10]} intensity={3} color="#ffffff" castShadow />
        <spotLight position={[-10, -10, -10]} intensity={2} color="#aaddff" />
        
        {/* Soft pristine studio environment mapping */}
        <Environment preset="city" />
        
        {/* Blinding white volumetric fog pulling the horizon inwards */}
        <fog attach="fog" args={['#f8f9fa', 10, 45]} />

        {/* Phase 1: The Hero Torus Knot (Z = 0) */}
        <Float speed={2} rotationIntensity={1} floatIntensity={1.5}>
           <mesh position={[0, 0, 0]}>
             <torusKnotGeometry args={[1.5, 0.5, 128, 32]} />
             <MeshTransmissionMaterial backside color="#ffffff" transmission={0.95} thickness={2} roughness={0.1} ior={1.3} chromaticAberration={0.06} />
           </mesh>
        </Float>

        {/* Phase 2: The Capabilities Asteroid Field (Z = -15 to -40) */}
        {Array.from({ length: 45 }).map((_, i) => (
          <Float key={i} speed={Math.random() * 2} rotationIntensity={Math.random() * 3} floatIntensity={2}>
            <mesh position={[(Math.random() - 0.5) * 40, (Math.random() - 0.5) * 40, -10 - Math.random() * 35]}>
              {/* Random architectural debris */}
              {Math.random() > 0.5 ? (
                <boxGeometry args={[Math.random() * 2, Math.random() * 8, Math.random() * 2]} />
              ) : (
                <octahedronGeometry args={[Math.random() * 3]} />
              )}
              {/* Reflective structural materials */}
              <meshStandardMaterial color="#ffffff" roughness={0.1} metalness={0.2} transparent opacity={0.35} />
            </mesh>
          </Float>
        ))}

        {/* Phase 3: The Wireframe Core (Z = -50 to -70) */}
        {Array.from({ length: 15 }).map((_, i) => (
          <mesh key={`ring-${i}`} position={[0, 0, -45 - (i * 3)]} rotation={[0, 0, i * 0.3]}>
            <torusGeometry args={[15, 0.05, 32, 100]} />
            <meshBasicMaterial color="#0a0a0a" transparent opacity={(1 - (i * 0.05)) * 0.15} />
          </mesh>
        ))}
      </Canvas>
    </div>
  )
}
