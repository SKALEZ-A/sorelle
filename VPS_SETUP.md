# VPS Backend Setup Guide

## Environment Variables Required

Update your `.env.local` file with these variables:

```bash
# Database (PostgreSQL)
# For local development, you can use the Supabase connection for now
# For production on VPS, this will be: postgresql://user:password@localhost:5432/ecommerce
DATABASE_URL=postgresql://postgres:Olusupabase1@db.ekahqvpwdexqayuyfquj.supabase.co:5432/postgres

# NextAuth.js
NEXTAUTH_SECRET=your-secret-key-change-this-in-production
NEXTAUTH_URL=http://localhost:3000

# Cloudflare R2 (to be filled in later)
CLOUDFLARE_R2_ACCOUNT_ID=
CLOUDFLARE_R2_ACCESS_KEY_ID=
CLOUDFLARE_R2_SECRET_ACCESS_KEY=
CLOUDFLARE_R2_BUCKET_NAME=
NEXT_PUBLIC_R2_PUBLIC_URL=

# Paystack (to be filled in later)
NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY=
PAYSTACK_SECRET_KEY=

# Email (Resend - to be filled in later)
RESEND_API_KEY=
RESEND_FROM_EMAIL=noreply@sorelle.com
```

## Initial Setup Steps

### 1. Initialize Prisma
```bash
npx prisma generate
npx prisma migrate dev --name init
npx prisma db seed
```

### 2. Test the Database Connection
```bash
npx prisma studio
```

This will open Prisma Studio at http://localhost:5555 where you can view and edit your database.

### 3. Default Admin Credentials
After running the seed script:
- Email: admin@sorelle.com
- Password: admin123

**Important**: Change this password immediately after first login!

## Next Steps

The code has been updated to use Prisma instead of Supabase. The following has been implemented:

1. ✅ Prisma schema with all required tables
2. ✅ Database seed script with initial data
3. ✅ Package scripts for Prisma operations
4. ✅ AWS SDK for Cloudflare R2 (S3-compatible)

### Still To Do:
1. Implement NextAuth.js for authentication
2. Replace Supabase client code with Prisma client
3. Update all database queries to use Prisma
4. Add Docker configuration
5. Add deployment scripts
