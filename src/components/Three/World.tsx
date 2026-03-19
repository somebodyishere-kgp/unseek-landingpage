import React, { useRef, useMemo, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Float, PerspectiveCamera, MeshTransmissionMaterial, useScroll } from '@react-three/drei'
import * as THREE from 'three'

const RealityAnchor = () => {
  const meshRef = useRef<THREE.Mesh>(null!)
  const scrollRef = useRef(0)
  const totalHeightRef = useRef(0)

  useEffect(() => {
    const updateHeight = () => {
      totalHeightRef.current = document.documentElement.scrollHeight - window.innerHeight
    }
    updateHeight()
    window.addEventListener('resize', updateHeight)
    return () => window.removeEventListener('resize', updateHeight)
  }, [])

  useFrame((state) => {
    if (totalHeightRef.current <= 0) return
    const progress = window.scrollY / totalHeightRef.current
    scrollRef.current = THREE.MathUtils.lerp(scrollRef.current, progress, 0.1)
    
    const p = scrollRef.current
    
    // Mapping ranges manually
    const r1 = Math.min(1, Math.max(0, (p - 0) / 0.33))
    const r2 = Math.min(1, Math.max(0, (p - 0.33) / 0.33))
    const r3 = Math.min(1, Math.max(0, (p - 0.66) / 0.33))

    // Evolving form based on scroll
    meshRef.current.rotation.x += 0.005
    meshRef.current.rotation.y += 0.005
    
    const targetScale = 1 + r1 * 0.5 - r2 * 0.3 + r3 * 0.8
    meshRef.current.scale.setScalar(targetScale)
  })

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef} position={[0, 0, -3]}>
        <octahedronGeometry args={[1.5, 0]} />
        <MeshTransmissionMaterial
          backside
          samples={6}
          thickness={2}
          chromaticAberration={0.05}
          anisotropy={0.1}
          distortion={0.1}
          distortionScale={0.1}
          temporalDistortion={0.1}
          color="#FFFFFF"
          attenuationDistance={1}
          attenuationColor="#F3F2E8"
        />
      </mesh>
    </Float>
  )
}

const FlowNoodle = () => {
  const points = useMemo(() => {
    const p = []
    for (let i = 0; i < 20; i++) {
       p.push(new THREE.Vector3((i - 10) * 2, Math.sin(i * 0.5) * 5, -5))
    }
    return new THREE.CatmullRomCurve3(p)
  }, [])

  const lineRef = useRef<THREE.Mesh>(null!)
  const totalHeightRef = useRef(0)

  useEffect(() => {
    const updateHeight = () => {
      totalHeightRef.current = document.documentElement.scrollHeight - window.innerHeight
    }
    updateHeight()
    window.addEventListener('resize', updateHeight)
    return () => window.removeEventListener('resize', updateHeight)
  }, [])

  useFrame(() => {
    if (totalHeightRef.current <= 0) return
    const progress = window.scrollY / totalHeightRef.current
    
    lineRef.current.rotation.z = progress * Math.PI * 2
    lineRef.current.position.y = Math.sin(progress * 5) * 2
  })

  return (
    <mesh ref={lineRef}>
      <tubeGeometry args={[points, 100, 0.05, 8, false]} />
      <meshStandardMaterial color="#8ED565" emissive="#8ED565" emissiveIntensity={0.5} transparent opacity={0.6} />
    </mesh>
  )
}

export const World = () => {
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 8]} />
      <ambientLight intensity={0.5} />
      
      {/* Warm, Tactile Lighting */}
      <pointLight position={[10, 10, 10]} intensity={1.5} color="#F7E44F" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#D9C5F4" />
      <spotLight position={[0, 5, 5]} intensity={1} angle={0.8} penumbra={1} color="#FFFFFF" />
      
      <RealityAnchor />
      <FlowNoodle />

      <fog attach="fog" args={['#F3F2E8', 10, 25]} />
    </>
  )
}
