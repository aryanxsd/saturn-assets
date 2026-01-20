"use client"

import { Canvas, useFrame } from "@react-three/fiber"
import { OrbitControls, Environment } from "@react-three/drei"
import { Suspense, useMemo, useRef } from "react"
import * as THREE from "three"
import { AssetItem } from "@/lib/assets"

function getMaterialStyle(name: string) {
  const n = name.toLowerCase()

  // 🔥 Different engineering-grade material styles
  if (n.includes("test")) {
    // Neon polymer
    return {
      color: "#ff3b30",
      roughness: 0.25,
      metalness: 0.1,
      clearcoat: 0.9,
      clearcoatRoughness: 0.15,
    }
  }

  if (n.includes("sphere")) {
    // Glass-like
    return {
      color: "#4f46e5",
      roughness: 0.05,
      metalness: 0.0,
      transmission: 1.0,
      thickness: 0.9,
      ior: 1.35,
    }
  }

  if (n.includes("torus")) {
    // Brushed metal
    return {
      color: "#0ea5e9",
      roughness: 0.2,
      metalness: 1.0,
      clearcoat: 0.4,
      clearcoatRoughness: 0.2,
    }
  }

  if (n.includes("cylinder")) {
    // Matte engineering ceramic
    return {
      color: "#111827",
      roughness: 0.85,
      metalness: 0.05,
    }
  }

  // default
  return {
    color: "#6b7280",
    roughness: 0.5,
    metalness: 0.3,
  }
}

function ProceduralModel({ asset }: { asset: AssetItem }) {
  const group = useRef<THREE.Group>(null)

  // subtle rotation like SaturnLabs
  useFrame((state) => {
    if (!group.current) return
    group.current.rotation.y = state.clock.getElapsedTime() * 0.35
  })

  const materialProps = useMemo(() => getMaterialStyle(asset.name), [asset.name])

  const geometry = useMemo(() => {
    switch (asset.type) {
      case "box":
        return new THREE.BoxGeometry(1.2, 1.2, 1.2)
      case "sphere":
        return new THREE.SphereGeometry(0.85, 64, 64)
      case "torus":
        return new THREE.TorusGeometry(0.75, 0.25, 48, 120)
      case "cylinder":
        return new THREE.CylinderGeometry(0.65, 0.65, 1.4, 64)
      default:
        return new THREE.BoxGeometry(1, 1, 1)
    }
  }, [asset.type])

  return (
    <group ref={group}>
      <mesh castShadow receiveShadow geometry={geometry}>
        {/* Physical material = premium */}
        <meshPhysicalMaterial {...materialProps} />
      </mesh>

      {/* Ground shadow */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.1, 0]} receiveShadow>
        <circleGeometry args={[1.8, 64]} />
        <shadowMaterial opacity={0.25} />
      </mesh>
    </group>
  )
}

export default function ModelViewer({ asset }: { asset: AssetItem }) {
  return (
    <div className="h-[480px] w-full overflow-hidden rounded-2xl bg-neutral-100">
      <Canvas
        shadows
        camera={{ position: [2.4, 1.4, 2.4], fov: 42 }}
        gl={{ antialias: true }}
      >
        <Suspense fallback={null}>
          {/* studio lighting */}
          <ambientLight intensity={0.6} />
          <directionalLight
            position={[5, 6, 4]}
            intensity={1.4}
            castShadow
            shadow-mapSize-width={2048}
            shadow-mapSize-height={2048}
          />
          <directionalLight position={[-4, 2, -2]} intensity={0.6} />

          {/* HDR environment = makes materials look expensive */}
          <Environment preset="studio" />

          <ProceduralModel asset={asset} />

          <OrbitControls enablePan={false} />
        </Suspense>
      </Canvas>
    </div>
  )
}
