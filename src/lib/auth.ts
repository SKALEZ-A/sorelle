import { NextAuthConfig } from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import { prisma } from "@/lib/db"
import bcrypt from "bcryptjs"

export const authConfig: NextAuthConfig = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Invalid credentials")
        }

        const user = await prisma.user.findUnique({
          where: { email: credentials.email as string },
          include: {
            members: {
              include: {
                store: true,
              },
            },
          },
        })

        if (!user) {
          throw new Error("Invalid credentials")
        }

        const password = typeof user.password === "string" ? user.password : ""
        const isPasswordValid = await bcrypt.compare(
          credentials.password as string,
          password
        )

        if (!isPasswordValid) {
          throw new Error("Invalid credentials")
        }

        // Check if user is a store member
        const members = (user as any).members
        if (!members || members.length === 0) {
          throw new Error("Not authorized")
        }

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
          storeId: members[0].storeId,
        }
      },
    }),
  ],
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/admin/login",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id
        token.role = user.role
        token.storeId = user.storeId
      }
      return token
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string
        session.user.role = token.role as string
        session.user.storeId = token.storeId as string
      }
      return session
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
  // Trust the production host so NextAuth accepts requests to sorelle.tech.
  // Required in production when AUTH_URL is not set (NextAuth only auto-enables
  // trustHost when AUTH_URL is present, not NEXTAUTH_URL).
  trustHost: true,
}
