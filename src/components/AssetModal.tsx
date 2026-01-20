"use client"

import { useEffect } from "react"
import { AssetItem } from "@/lib/assets"
import ModelViewer from "./ModelViewer"
import { AnimatePresence, motion } from "framer-motion"

export default function AssetModal({
  asset,
  onClose,
}: {
  asset: AssetItem
  onClose: () => void
}) {
  // ESC close + lock scroll
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }

    document.addEventListener("keydown", onKeyDown)
    document.body.style.overflow = "hidden"

    return () => {
      document.removeEventListener("keydown", onKeyDown)
      document.body.style.overflow = ""
    }
  }, [onClose])

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center">
        {/* Overlay */}
        <motion.button
          onClick={onClose}
          aria-label="Close modal overlay"
          className="absolute inset-0 bg-black/25 backdrop-blur-[2px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        />

        {/* Modal */}
        <motion.div
          className="relative z-10 w-[92vw] max-w-5xl overflow-hidden rounded-3xl bg-white shadow-[0_30px_80px_rgba(0,0,0,0.25)]"
          initial={{ opacity: 0, scale: 0.98, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.98, y: 8 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
          role="dialog"
          aria-modal="true"
        >
          {/* Top bar */}
          <div className="flex items-center justify-between border-b border-neutral-200 px-8 py-5">
            <h2 className="text-xl font-semibold text-neutral-900">
              {asset.name}
            </h2>

            <button
              onClick={onClose}
              className="grid h-10 w-10 place-items-center rounded-full text-neutral-500 transition hover:bg-neutral-100 hover:text-neutral-900"
              aria-label="Close modal"
            >
              ✕
            </button>
          </div>

          {/* Viewer */}
          <div className="px-8 py-7">
            <ModelViewer asset={asset} />

            <div className="mt-5 flex justify-center">
              <div className="rounded-full border border-neutral-300 bg-white px-5 py-2 text-sm text-neutral-600 shadow-sm">
                Drag to rotate • Scroll to zoom
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
