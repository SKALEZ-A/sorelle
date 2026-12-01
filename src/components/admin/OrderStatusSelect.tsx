"use client";

import { updateOrderStatus } from "@/app/admin/actions";

type Props = {
  orderId: string;
  currentStatus: string;
};

export function OrderStatusSelect({ orderId, currentStatus }: Props) {
  const statuses = ["pending", "processing", "shipped", "delivered", "cancelled"];

  async function handleStatusChange(e: React.ChangeEvent<HTMLSelectElement>) {
    const fd = new FormData();
    fd.append("id", orderId);
    fd.append("orderStatus", e.target.value);
    await updateOrderStatus(fd);
  }

  return (
    <select
      value={currentStatus}
      onChange={handleStatusChange}
      className="text-sm border border-gray-300 rounded px-2 py-1 bg-white"
    >
      {statuses.map((s) => (
        <option key={s} value={s}>
          {s.charAt(0).toUpperCase() + s.slice(1)}
        </option>
      ))}
    </select>
  );
}
