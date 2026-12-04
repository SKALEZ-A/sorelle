import React from "react"
import { auth } from "@/auth"
import { prisma } from "@/lib/db"
import { Package, ShoppingCart, Clock, Store } from "lucide-react"

export default async function DashboardPage() {
  const session = await auth()
  const storeId = session?.user?.storeId
  const userName = session?.user?.name || session?.user?.email || "Owner"

  const [products, orders, totalProducts, totalOrders] = await Promise.all([
    prisma.product.findMany({
      where: { storeId },
      orderBy: { createdAt: "desc" },
      take: 5,
    }),
    prisma.order.findMany({
      where: { storeId },
      orderBy: { createdAt: "desc" },
      take: 5,
    }),
    prisma.product.count({ where: { storeId } }),
    prisma.order.count({ where: { storeId } }),
  ])

  const pendingOrders = orders.filter((o) => o.orderStatus === "pending").length

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">
          Welcome back, {userName}. Here is what is happening in your store.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard
          title="Total Products"
          value={totalProducts}
          icon={<Package className="w-6 h-6" />}
          bgClass="bg-blue-50"
          textClass="text-blue-600"
        />
        <StatCard
          title="Total Orders"
          value={totalOrders}
          icon={<ShoppingCart className="w-6 h-6" />}
          bgClass="bg-green-50"
          textClass="text-green-600"
        />
        <StatCard
          title="Pending Orders"
          value={pendingOrders}
          icon={<Clock className="w-6 h-6" />}
          bgClass="bg-amber-50"
          textClass="text-amber-600"
        />
        <StatCard
          title="Your Role"
          value={
            (session?.user?.role || "staff")
              .charAt(0)
              .toUpperCase() + (session?.user?.role || "staff").slice(1)
          }
          icon={<Store className="w-6 h-6" />}
          bgClass="bg-purple-50"
          textClass="text-purple-600"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <RecentCard
          title="Recent Products"
          items={products}
          empty="No products yet."
          renderItem={(p) => (
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-500 truncate max-w-[70px]">{p.slug}</span>
              <span className="ml-auto text-sm font-medium">₦{p.price}</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 capitalize">
                {p.status}
              </span>
            </div>
          )}
        />
        <RecentCard
          title="Recent Orders"
          items={orders}
          empty="No orders yet."
          renderItem={(o) => (
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-medium text-gray-900">{o.orderNumber}</div>
                <div className="text-xs text-gray-500">{o.customerName}</div>
              </div>
              <div className="text-right">
                <div className="text-sm font-medium text-gray-900">₦{o.total}</div>
                <span className="text-xs px-2 py-0.5 rounded-full bg-gray-100 text-gray-600 capitalize">
                  {o.orderStatus}
                </span>
              </div>
            </div>
          )}
        />
      </div>
    </div>
  )
}

function StatCard({
  title,
  value,
  icon,
  bgClass,
  textClass,
}: {
  title: string
  value: number | string
  icon: React.ReactElement
  bgClass: string
  textClass: string
}) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 flex items-center gap-4">
      <div className={`p-3 rounded-lg ${bgClass}`}>{icon}</div>
      <div>
        <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold">{title}</p>
        <p className={`text-2xl font-bold text-gray-900 ${textClass}`}>{value}</p>
      </div>
    </div>
  )
}

function RecentCard({
  title,
  items,
  empty,
  renderItem,
}: {
  title: string
  items: any[]
  empty: string
  renderItem: (item: any) => React.ReactElement
}) {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6">
      <h3 className="font-semibold text-gray-900 mb-4">{title}</h3>
      <div className="space-y-3">
        {items.length > 0 ? items.map(renderItem) : (
          <p className="text-sm text-gray-500">{empty}</p>
        )}
      </div>
    </div>
  )
}

