"use client"

import { useState } from "react"
import { assets, AssetItem } from "@/lib/assets"
import AssetCard from "@/components/AssetCard"
import AssetModal from "@/components/AssetModal"

export default function Page() {
  const [selected, setSelected] = useState<AssetItem | null>(null)

  return (
    <main className="min-h-screen bg-white">
      <div className="mx-auto max-w-6xl px-8 py-12">
        <h1 className="text-5xl font-semibold tracking-tight text-neutral-900">
          Assets
        </h1>
        <p className="mt-3 text-lg text-neutral-600">
          Browse and preview 3D models
        </p>

        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {assets.map((asset) => (
            <AssetCard
              key={asset.id}
              asset={asset}
              onClick={() => setSelected(asset)}
            />
          ))}
        </div>
      </div>

      {selected && (
        <AssetModal asset={selected} onClose={() => setSelected(null)} />
      )}
    </main>
  )
}
