'use client'

import { setProductStatus } from "@/app/admin/actions"

async function handleStatusChange(formData: FormData) {
  await setProductStatus(formData)
}

export function StatusSelect({ id, status }: { id: string; status: string }) {
  return (
    <form action={handleStatusChange}>
      <input type="hidden" name="id" value={id} />
      <select
        name="status"
        defaultValue={status}
        className="text-sm border border-gray-300 rounded px-2 py-1 bg-white"
        onChange={(e) => {
          const form = e.target.closest("form")
          if (form) form.requestSubmit()
        }}
      >
        {["available", "reserved", "sold", "archived"].map((s) => (
          <option key={s} value={s}>
            {s.charAt(0).toUpperCase() + s.slice(1)}
          </option>
        ))}
      </select>
    </form>
  )
}