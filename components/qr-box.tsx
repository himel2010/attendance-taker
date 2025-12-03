"use client"

import { QRCodeCanvas } from "qrcode.react"
import { useRef } from "react"
import { Button } from "./ui/button"
import { toast, Toaster } from "sonner"

export default function QRBox({ url, label }: { url: string; label: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  function copy() {
    navigator.clipboard.writeText(url)
    toast.success("URL copied to your clipboard")
  }

  function download() {
    const canvas = canvasRef.current
    if (!canvas) return

    const pngUrl = canvas.toDataURL("image/png")
    const link = document.createElement("a")
    link.download = "qr_code.png"
    link.href = pngUrl
    link.click()
  }

  return (
    <div className="flex flex-col items-center gap-4 ">
      {/* QR Wrapper with overlay */}
      <p className="text-lg font-bold text-[var(--muted)]">
        Take a screenshot and share your attendance QR code
      </p>
      <div className="relative bg-[var(--background)] p-4 rounded-lg">
        <QRCodeCanvas
          ref={canvasRef}
          value={url}
          size={256}
          level="H"
          includeMargin={true}
        />

        {/* Label Overlay (same style as your server component) */}
        <div
          className="
          absolute 
          top-1/2 left-1/2 
          -translate-x-1/2 -translate-y-1/2
          bg-white 
          px-3 py-2 
          font-black text-2xl text-black
        "
        >
          {label}
        </div>
      </div>

      {/* Buttons */}
      <div className="flex gap-2">
        <Button
          variant="outline"
          onClick={copy}
          className="px-3 py-1 border rounded"
        >
          Copy URL
        </Button>
      </div>
    </div>
  )
}
