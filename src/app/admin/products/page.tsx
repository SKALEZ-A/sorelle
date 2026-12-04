import { auth } from "@/auth"
import { prisma } from "@/lib/db"
import AddProductForm from "@/app/admin/components/AddProductForm"
import ImageUploader from "@/app/admin/components/ImageUploader"
import { StatusSelect } from "@/app/admin/components/StatusSelect"
import { DeleteButton } from "@/app/admin/components/DeleteButton"

export default async function ProductsPage() {
  const session = await auth()
  const storeId = session?.user?.storeId
  const [products, categories] = await Promise.all([
    prisma.product.findMany({
      where: { storeId },
      include: { images: { orderBy: { sortOrder: "asc" } }, category: true },
      orderBy: { createdAt: "desc" },
    }),
    prisma.category.findMany({ orderBy: { name: "asc" } }),
  ])

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Products</h1>
          <p className="text-gray-600">Manage your store catalog.</p>
        </div>
        <AddProductForm initialCategories={categories} />
      </div>

      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50">
              <th className="px-4 py-3 text-sm font-semibold text-gray-700">Product</th>
              <th className="px-4 py-3 text-sm font-semibold text-gray-700">Category</th>
              <th className="px-4 py-3 text-sm font-semibold text-gray-700">Price</th>
              <th className="px-4 py-3 text-sm font-semibold text-gray-700">Qty</th>
              <th className="px-4 py-3 text-sm font-semibold text-gray-700">Status</th>
              <th className="px-4 py-3 text-sm font-semibold text-gray-700">Image</th>
              <th className="px-4 py-3 text-sm font-semibold text-gray-700 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {products.length > 0 ? (
              products.map((p) => (
                <tr key={p.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div className="font-medium text-gray-900">{p.name}</div>
                    <div className="text-xs text-gray-500 truncate max-w-[80px]">{p.slug}</div>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-600">
                    {p.category?.name || "—"}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-900">₦{p.price}</td>
                  <td className="px-4 py-3 text-sm text-gray-900">{p.quantity}</td>
                  <td className="px-4 py-3">
                    <StatusSelect id={p.id} status={p.status} />
                  </td>
                  <td className="px-4 py-3">
                    {p.images.length > 0 ? (
                      <img
                        src={p.images[0].imageUrl}
                        alt=""
                        className="w-10 h-10 object-cover rounded bg-gray-100"
                      />
                    ) : (
                      <span className="text-xs text-gray-400">—</span>
                    )}
                    <ImageUploader productId={p.id} sortOrder={p.images.length} />
                  </td>
                  <td className="px-4 py-3 text-right">
                    <DeleteButton id={p.id} />
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} className="px-4 py-8 text-center text-gray-500">
                  No products yet. Add your first product above.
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
