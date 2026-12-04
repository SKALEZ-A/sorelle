import { auth } from "@/auth"
import { prisma } from "@/lib/db"
import { OrderStatusSelect } from "@/components/admin/OrderStatusSelect"

export default async function OrdersPage() {
  const session = await auth()
  const storeId = session?.user?.storeId
  const orders = await prisma.order.findMany({
    where: { storeId },
    orderBy: { createdAt: "desc" },
  })

  return (
    <div className="max-w-7xl mx-auto space-y-4">
      <h1 className="text-2xl font-bold text-gray-900">Orders</h1>
      <p className="text-gray-600">View and update customer orders.</p>

      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50">
              <th className="px-4 py-3 text-sm font-semibold text-gray-700">Order #</th>
              <th className="px-4 py-3 text-sm font-semibold text-gray-700">Customer</th>
              <th className="px-4 py-3 text-sm font-semibold text-gray-700">Total</th>
              <th className="px-4 py-3 text-sm font-semibold text-gray-700">Status</th>
              <th className="px-4 py-3 text-sm font-semibold text-gray-700">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {orders.length > 0 ? (
              orders.map((o) => (
                <tr key={o.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-gray-900">
                    {o.orderNumber}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600">{o.customerName}</td>
                  <td className="px-4 py-3 text-sm text-gray-900">₦{o.total}</td>
                  <td className="px-4 py-3">
                    <OrderStatusSelect orderId={o.id} currentStatus={o.orderStatus} />
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-500">
                    {new Date(o.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-gray-500">
                  No orders yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
        </div>
      </div>
    </div>
  )
}
