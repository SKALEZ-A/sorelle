import { auth as middleware } from "@/auth"
import { NextResponse } from "next/server"

export const runtime = "nodejs"

export default (middleware as any)(
  function middleware(req: any) {
    // Additional middleware logic can go here
    return NextResponse.next()
  },
  {
    callbacks: {
      authorized: ({ token, req }: { token: any; req: any }) => {
        const { pathname } = req.nextUrl
        // Allow public access to the login page and NextAuth API callbacks
        if (pathname.startsWith("/admin/login") || pathname.startsWith("/api/auth")) {
          return true
        }
        return !!token
      },
    },
  }
)

export const config = {
  matcher: ["/admin/:path*"],
}
