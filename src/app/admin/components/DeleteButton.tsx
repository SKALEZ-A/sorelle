'use client'

import { deleteProduct } from "@/app/admin/actions"
import { Trash2 } from "lucide-react"

export function DeleteButton({ id }: { id: string }) {
  async function handleDelete(formData: FormData) {
    if (!window.confirm("Delete this product?")) return
    await deleteProduct(formData)
  }

  return (
    <form action={handleDelete}>
      <input type="hidden" name="id" value={id} />
      <button
        type="submit"
        className="text-sm text-red-600 hover:text-red-800 font-medium"
      >
        <Trash2 size={16} className="mr-1.5" /> Delete
      </button>
    </form>
  )
}