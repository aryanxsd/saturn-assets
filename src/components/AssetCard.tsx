"use client"

import { AssetItem } from "@/lib/assets"
import { Canvas } from "@react-three/fiber"
import { Environment, OrbitControls, Center } from "@react-three/drei"
import { Suspense } from "react"

function getMaterialStyle(kind: "box" | "sphere" | "torus" | "cylinder") {
  if (kind === "box")
    return {
      color: "#ff3b30",
      roughness: 0.25,
      metalness: 0.1,
      clearcoat: 0.9,
      clearcoatRoughness: 0.15,
    }

  if (kind === "sphere")
    return {
      color: "#4f46e5",
      roughness: 0.05,
      metalness: 0.0,
      clearcoat: 0.8,
    }

  if (kind === "torus")
    return {
      color: "#0ea5e9",
      roughness: 0.2,
      metalness: 1.0,
      clearcoat: 0.35,
      clearcoatRoughness: 0.2,
    }

  // cylinder
  return {
    color: "#111827",
    roughness: 0.85,
    metalness: 0.05,
  }
}

function PrimitivePreview({
  kind,
}: {
  kind: "box" | "sphere" | "torus" | "cylinder"
}) {
  const mat = getMaterialStyle(kind)

  return (
    <Center>
      {kind === "box" && (
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.2, 1.2, 1.2]} />
          <meshPhysicalMaterial {...mat} />
        </mesh>
      )}

      {kind === "sphere" && (
        <mesh castShadow receiveShadow>
          <sphereGeometry args={[0.9, 64, 64]} />
          <meshPhysicalMaterial {...mat} />
        </mesh>
      )}

      {kind === "torus" && (
        <mesh castShadow receiveShadow rotation={[0.4, 0.3, 0]}>
          <torusGeometry args={[0.85, 0.28, 64, 120]} />
          <meshPhysicalMaterial {...mat} />
        </mesh>
      )}

      {kind === "cylinder" && (
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[0.7, 0.7, 1.4, 64]} />
          <meshPhysicalMaterial {...mat} />
        </mesh>
      )}
    </Center>
  )
}

export default function AssetCard({
  asset,
  onClick,
}: {
  asset: AssetItem
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className="group w-full overflow-hidden rounded-2xl border border-neutral-200 bg-white text-left shadow-[0_6px_20px_rgba(0,0,0,0.06)] transition hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(0,0,0,0.10)] active:translate-y-0"
    >
      <div className="aspect-[4/3] bg-neutral-100">
        <Canvas shadows camera={{ position: [2.2, 1.2, 2.2], fov: 40 }}>
          <Suspense fallback={null}>
            {/* LIGHTS */}
            <ambientLight intensity={0.55} />
            <directionalLight
              position={[5, 6, 4]}
              intensity={1.2}
              castShadow
              shadow-mapSize-width={1024}
              shadow-mapSize-height={1024}
            />
            <directionalLight position={[-4, 2, -2]} intensity={0.4} />

            <Environment preset="studio" />

            {/* MODEL */}
            <PrimitivePreview kind={asset.type} />

            {/* SHADOW PLANE */}
            <mesh
              rotation={[-Math.PI / 2, 0, 0]}
              position={[0, -1.2, 0]}
              receiveShadow
            >
              <planeGeometry args={[20, 20]} />
              <shadowMaterial opacity={0.25} />
            </mesh>

            {/* CONTROLS */}
            <OrbitControls
              enableZoom={false}
              enablePan={false}
              autoRotate
              autoRotateSpeed={1.2}
            />
          </Suspense>
        </Canvas>
      </div>

      <div className="px-4 py-3">
        <h3 className="font-semibold text-neutral-900">{asset.name}</h3>
        <p className="mt-1 text-sm text-neutral-500">Click to preview</p>
      </div>
    </button>
  )
}
