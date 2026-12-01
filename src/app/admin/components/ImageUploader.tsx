'use client'

import { useState } from "react"
import { addProductImage } from "@/app/admin/actions"
import { Upload } from "lucide-react"

interface ImageUploaderProps {
  productId: string
  sortOrder?: number
}

export default function ImageUploader({ productId, sortOrder = 0 }: ImageUploaderProps) {
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState("")

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    setError("")
    try {
      const formData = new FormData()
      formData.append("file", file)
      formData.append("folder", "products")
      const res = await fetch("/api/upload", { method: "POST", body: formData })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || "Upload failed")

      const fd = new FormData()
      fd.append("productId", productId)
      fd.append("imageUrl", data.url)
      fd.append("storageKey", data.key)
      fd.append("sortOrder", String(sortOrder))
      await addProductImage(fd)
      e.target.value = ""
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed")
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <label className="flex items-center gap-2 text-xs text-gray-500 uppercase tracking-wider font-semibold">
        <Upload size={12} /> Add image to this product
      </label>
      <input
        type="file"
        accept="image/*"
        disabled={uploading}
        onChange={handleUpload}
        className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 disabled:opacity-50"
      />
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  )
}
