'use client'

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { signOut } from "next-auth/react"
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Settings,
  LogOut,
  ChevronRight,
  X,
  Menu,
} from "lucide-react"

const navItems = [
  { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { name: "Products", href: "/admin/products", icon: Package },
  { name: "Orders", href: "/admin/orders", icon: ShoppingCart },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  // Sidebar starts closed (mobile-safe). On desktop (lg+) the `lg:` utilities
  // below force it open, so it is visible by default on large screens.
  const [collapsed, setCollapsed] = useState(true)
  const pathname = usePathname()

  // On the login page, render children full-width without the sidebar shell.
  useEffect(() => {
    if (pathname === "/admin/login") setCollapsed(true)
  }, [pathname])

  const isLogin = pathname === "/admin/login"

  return (
    <div className="flex h-screen bg-gray-50">
      {!isLogin && (
        <aside
          className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200 transition-all duration-300 ${
            collapsed ? "-translate-x-full" : "translate-x-0"
          } lg:translate-x-0`}
        >
          <div className="flex h-16 items-center justify-between px-4 border-b border-gray-200">
            <h1 className="font-bold text-gray-900 italic tracking-tight">SORELLE</h1>
            <button
              onClick={() => setCollapsed(!collapsed)}
              className="p-2 rounded-md text-gray-500 hover:bg-gray-100 lg:hidden"
            >
              {collapsed ? <ChevronRight size={20} /> : <X size={20} />}
            </button>
          </div>
          <nav className="mt-6 px-3 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href || pathname.startsWith(item.href + "/")
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition ${
                    isActive
                      ? "bg-blue-50 text-blue-700"
                      : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                  }`}
                >
                  <Icon size={18} />
                  {item.name}
                </Link>
              )
            })}
          </nav>
          <div className="absolute bottom-0 left-0 w-full p-4 border-t border-gray-200">
            <button
              onClick={() => signOut({ callbackUrl: "/admin/login" })}
              className="flex w-full items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium text-red-600 hover:bg-red-50 transition"
            >
              <LogOut size={18} /> Sign out
            </button>
          </div>
        </aside>
      )}

      <div className={`flex-1 flex flex-col min-w-0 transition-all duration-300 ${isLogin ? "ml-0" : "ml-0 lg:ml-64"}`}>
        {!isLogin && (
          <>
            <header className="h-16 border-b border-gray-200 bg-white flex items-center justify-between px-6 sticky top-0 z-20">
              <div className="flex items-center gap-3 min-w-0">
                <button
                  onClick={() => setCollapsed(!collapsed)}
                  className="p-2 rounded-md text-gray-500 hover:bg-gray-100 lg:hidden shrink-0"
                >
                  <Menu size={20} />
                </button>
                <h2 className="text-lg font-semibold text-gray-800 truncate min-w-0">{pageTitle(pathname)}</h2>
              </div>
              <div className="flex items-center gap-4 shrink-0">
                <span className="hidden sm:block text-sm text-gray-600">Store Owner</span>
              </div>
            </header>
            <footer className="border-t border-gray-200 bg-white px-6 py-3 flex items-center justify-between text-xs text-gray-500 shrink-0">
              <span className="font-medium text-gray-700 truncate">SORELLE Admin</span>
              <span className="text-gray-400">{new Date().getFullYear()}</span>
            </footer>
          </>
        )}
        <main className={`flex-1 overflow-y-auto min-w-0 p-4 sm:p-6 ${isLogin ? "p-0" : ""}`}>{children}</main>
      </div>
    </div>
  )
}

function pageTitle(path: string) {
  if (path === "/admin") return "Dashboard"
  if (path === "/admin/products" || path.startsWith("/admin/products/")) return "Products"
  if (path === "/admin/orders" || path.startsWith("/admin/orders/")) return "Orders"
  return "Admin"
}
