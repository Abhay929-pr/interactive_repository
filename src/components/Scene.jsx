import React, { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import { Points, PointMaterial } from '@react-three/drei'
import * as THREE from 'three'

const Scene = ({ mousePosition }) => {
  const pointsRef = useRef()
  const groupRef = useRef()

  // Generate particle positions for constellation effect
  const particles = useMemo(() => {
    const count = 2000
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    
    for (let i = 0; i < count; i++) {
      // Create a more structured constellation pattern
      const radius = Math.random() * 10 + 5
      const theta = Math.random() * Math.PI * 2
      const phi = Math.random() * Math.PI
      
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
      positions[i * 3 + 2] = radius * Math.cos(phi)
      
      // Vary colors for depth effect
      const color = new THREE.Color()
      color.setHSL(0.6 + Math.random() * 0.1, 0.8, 0.5 + Math.random() * 0.3)
      colors[i * 3] = color.r
      colors[i * 3 + 1] = color.g
      colors[i * 3 + 2] = color.b
    }
    
    return { positions, colors }
  }, [])

  useFrame((state, delta) => {
    if (pointsRef.current && groupRef.current) {
      // Rotate the entire constellation
      groupRef.current.rotation.y += delta * 0.1
      groupRef.current.rotation.x += delta * 0.05
      
      // Add subtle floating motion
      pointsRef.current.rotation.y += delta * 0.05
      
      // Mouse interaction - create subtle warp effect
      if (mousePosition) {
        const mouseX = (mousePosition.x / window.innerWidth) * 2 - 1
        const mouseY = -(mousePosition.y / window.innerHeight) * 2 + 1
        
        // Subtle tilt based on mouse position
        groupRef.current.rotation.x += mouseY * delta * 0.1
        groupRef.current.rotation.y += mouseX * delta * 0.1
      }
    }
  })

  return (
    <group ref={groupRef}>
      {/* Main constellation */}
      <Points
        ref={pointsRef}
        positions={particles.positions}
        colors={particles.colors}
        stride={3}
        frustumCulled={false}
      >
        <PointMaterial
          transparent
          color="#00BFFF"
          size={0.02}
          sizeAttenuation={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </Points>
      
      {/* Additional smaller particles for depth */}
      <Points
        positions={particles.positions}
        colors={particles.colors}
        stride={3}
        frustumCulled={false}
      >
        <PointMaterial
          transparent
          color="#40D4FF"
          size={0.01}
          sizeAttenuation={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </Points>
      
      {/* Ambient light for subtle glow */}
      <ambientLight intensity={0.1} />
      
      {/* Directional light for depth */}
      <directionalLight
        position={[10, 10, 5]}
        intensity={0.3}
        color="#00BFFF"
      />
    </group>
  )
}

export default Scene
