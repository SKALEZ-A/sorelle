# E-commerce Backend & Admin Management Implementation Specification (VPS Approach)

## 1. Project Objective

Extend the existing e-commerce application with a secure, maintainable backend and an easy-to-use administration system, deployed on a cost-effective VPS infrastructure.

The customer-facing frontend has already been built. **Do not rebuild, redesign, or replace the existing frontend.** Inspect the current codebase and preserve its existing design, components, routes, styling conventions, product presentation, cart experience, and checkout experience wherever practical.

The business is a single online store with multiple authorized administrators. Most products are unique, one-time-purchase items. Once a unique item has been successfully purchased, it must no longer be available for purchase.

## 2. Core Product Requirements

Build backend functionality that allows authorized owners and staff to:

- Sign in securely to an administration area.
- Add, edit, publish, unpublish, archive, and manage products.
- Upload multiple product images from a computer or mobile device.
- Set product names, descriptions, prices, categories, and available quantities.
- Manage products that have only one available unit.
- Manage products that have multiple units.
- View and manage customer orders.
- View payment status and transaction references.
- Update fulfilment and delivery status.
- Manage staff accounts and permissions.
- View useful store activity and basic sales information.

Customers must be able to:

- Browse available products without creating an account.
- View product details and images.
- Add available products to a cart.
- Complete checkout as a guest.
- Provide their name, email address, phone number, and delivery information.
- Pay through Paystack.
- Receive an order confirmation and relevant order updates.

**Customer registration is not required.** Authentication is required for administrators and authorized staff only. Do not force customers to create accounts to purchase products.

## 3. Recommended Technical Direction (VPS-Based)

Use the following as the preferred starting point, while evaluating the existing project and choosing the most suitable implementation:

| Concern | Preferred technology | Responsibility |
|---|---|---|
| Existing application | Existing Next.js project | Preserve and extend the current application |
| VPS | DigitalOcean/Linode ($5-10/mo) | Host PostgreSQL, Node.js, and app |
| Database | PostgreSQL 14+ (direct on VPS) | Store products, users, orders, payments, inventory and delivery data |
| ORM | Prisma | Type-safe database access with migrations |
| Authentication | NextAuth.js v5 (Auth.js) | Admin and staff authentication with credentials provider |
| Authorization | Server-side middleware checks | Enforce access permissions by role |
| Product image storage | Cloudflare R2 (free tier) | Store product image files |
| Payments | Paystack | Process customer payments |
| Email notifications | Resend (free tier) | Send order confirmations and updates |
| Containerization | Docker & Docker Compose | Easy deployment and management |
| Process management | PM2 | Keep application running with auto-restart |
| Web server | Nginx | Reverse proxy, SSL, static file serving |
| SSL | Let's Encrypt (Certbot) | Free HTTPS certificates |

### Cost Breakdown (Monthly)
- VPS: $5-10
- PostgreSQL: Free (self-hosted)
- Cloudflare R2: Free (10GB storage)
- Resend: Free (3,000 emails/month)
- Paystack: No monthly fee (1.5% + ₦100 per transaction)
- Let's Encrypt: Free
- **Total: $5-30/month**

Do not introduce unnecessary services or dependencies. Keep the architecture understandable and affordable to operate for a small-to-medium business.

The browser must never be trusted to determine product prices, stock availability, payment success, order totals, or user permissions.

## 4. VPS Infrastructure Setup

### Server Requirements
- **OS**: Ubuntu 22.04 LTS
- **RAM**: 1GB minimum, 2GB recommended
- **Storage**: 25GB minimum, 40GB recommended
- **CPU**: 1-2 cores

### Software Stack on VPS
1. **Docker & Docker Compose** - Container orchestration
2. **PostgreSQL 14+** - Database (in Docker container)
3. **Redis (optional)** - Session caching (in Docker container)
4. **Next.js App** - Application (in Docker container)
5. **Nginx** - Reverse proxy and SSL termination
6. **PM2** - Process manager (or use Docker orchestration)
7. **Certbot** - SSL certificate automation
8. **UFW** - Firewall configuration

### Security Setup
- Configure UFW firewall (allow ports 80, 443, 22 only)
- SSH key authentication (disable password login)
- Fail2Ban for SSH protection
- Regular security updates
- Database connection restricted to localhost
- Environment variables for all secrets

### Backup Strategy
- Automated daily database backups using `pg_dump`
- Store backups in Cloudflare R2 or local storage
- Keep 7-30 days of backups
- Manual backup before major changes

## 5. Product and Inventory Behaviour

Products must support both unique items and products with multiple units.

### Product information
Each product should support, where relevant:
- Product name
- Unique product slug or identifier
- Description
- Price
- Category
- One or more images
- Quantity available
- Publication/availability status
- Creation and last-updated timestamps

Store money as integer values in the smallest currency unit (kobo for NGN). Avoid floating-point arithmetic for monetary calculations.

### Product states
Use clear, consistently enforced states. At minimum, support:
- `available`: listed and eligible for purchase when stock is available.
- `reserved`: stock is temporarily held for an active checkout.
- `sold`: no remaining units are available for purchase.
- `archived`: intentionally removed from the active catalogue.

### Unique, one-time-purchase products
For most products, the default quantity should be one.

When a unique item is successfully purchased:
- Its available quantity must become zero.
- It must no longer be purchasable.
- It should disappear from active product listings or display a clear sold-out state.
- The product record must remain in the database for order history and reporting.
- Administrators should be able to view sold products.

Do not delete sold products.

### Multiple-quantity products
For products with multiple identical units, each confirmed purchase should reduce available stock by the purchased quantity. Prevent purchases exceeding the available quantity.

### Concurrency and reservations
Prevent two customers from purchasing or reserving the same final unit at the same time.

Implement inventory reservation using a reliable transactional approach at the database/server level. Use Prisma transactions with `SELECT FOR UPDATE` or equivalent row locking. Do not rely on frontend checks or client-side cart state.

A reservation should:
- Be associated with an order and product.
- Record the quantity reserved.
- Have an expiry time.
- Have a state such as active, confirmed, or released.
- Prevent the reserved quantity from being sold to another customer.
- Be confirmed when payment is successfully verified.
- Be released when checkout expires or payment definitively fails.

Choose a sensible configurable reservation duration (for example, 10 minutes). Handle late payment notifications carefully: never silently oversell an item if payment arrives after a reservation has expired.

Reservation creation, stock validation, order creation, and order-item snapshots should be coordinated atomically using Prisma transactions.

## 6. Product Image Storage

Use Cloudflare R2 free tier for product images. Do not store image binary data directly in PostgreSQL.

Expected upload behaviour:
1. An authenticated administrator selects one or more images.
2. The server verifies the user's identity and permission to manage products.
3. The server validates file type, file size, and allowed image formats.
4. The server uploads the file to R2 using the AWS S3 SDK (R2 is S3-compatible).
5. The application stores the stable image URL and image ordering metadata in the database.

Security and maintenance requirements:
- Never expose R2 secret access credentials in browser code.
- Restrict uploads to appropriate image formats such as JPEG, PNG, and WebP.
- Set a reasonable file-size limit (for example, 5 MB per image).
- Limit the number of images per product to a sensible amount (for example, six initially).
- Use random storage keys rather than trusting original filenames.
- Configure bucket CORS only for the required application origins and methods.
- Remove obsolete storage objects when images are replaced or products are permanently removed.

The product upload experience must be straightforward for a non-technical owner using a phone or computer.

## 7. Authentication, Team Management, and Roles

Only authorized administrators and staff should access administrative functionality.

Customers must be able to browse and purchase through guest checkout without signing in.

### Authentication Implementation
Use NextAuth.js v5 (Auth.js) with the Credentials provider:
- Store user credentials in the `users` table (hashed passwords with bcrypt)
- Server-side session management with secure cookies
- JWT or database-backed sessions
- No public registration - only owner can create admin accounts

### Roles
Support at least these roles:
| Role | Expected permissions |
|---|---|
| Owner | Full store access, including team management and store settings |
| Manager | Manage products, categories, inventory, orders, and deliveries; no ownership or critical account-transfer privileges |
| Staff | Access assigned operational information and perform permitted order/fulfilment updates |

The exact permission matrix should be implemented explicitly and consistently on the server using middleware.

### Team onboarding
- The owner can invite staff by email.
- The owner creates staff accounts directly (no self-registration).
- Each person has an individual account.
- Do not share one administrator login among multiple people.
- Users must not be able to assign themselves a role or elevate their own permissions.
- Only the owner can invite, disable, or remove team members.
- Protect against removing or demoting the last active owner.
- Keep an audit trail of important administrative actions.

Do not allow public sign-up to create an administrator account. Initial owner creation must use a controlled setup process (CLI script or database seed).

## 8. Database Schema (Prisma)

### Prisma Schema Structure

```prisma
// This is a reference - actual schema will be in prisma/schema.prisma

model Store {
  id        String   @id @default(uuid())
  name      String
  currency  String   @default("NGN")
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  members   StoreMember[]
  categories Category[]
  products  Product[]
  orders    Order[]
  activityLogs AdminActivityLog[]
}

model User {
  id        String   @id @default(uuid())
  email     String   @unique
  password  String   // bcrypt hashed
  name      String?
  role      String   @default("staff") // owner, manager, staff
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  members   StoreMember[]
  activityLogs AdminActivityLog[]
}

model StoreMember {
  id        String   @id @default(uuid())
  storeId   String
  userId    String
  role      String   // owner, manager, staff
  createdAt DateTime @default(now())

  store     Store    @relation(fields: [storeId], references: [id], onDelete: Cascade)
  user      User     @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@unique([storeId, userId])
}

model Category {
  id        String   @id @default(uuid())
  storeId   String
  name      String
  slug      String
  createdAt DateTime @default(now())

  store     Store    @relation(fields: [storeId], references: [id], onDelete: Cascade)
  products  Product[]

  @@unique([storeId, slug])
}

model Product {
  id          String   @id @default(uuid())
  storeId     String
  categoryId  String?
  name        String
  slug        String
  description String?
  price       Int      // in kobo
  quantity    Int      @default(0)
  status      String   @default("available") // available, reserved, sold, archived
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  store       Store           @relation(fields: [storeId], references: [id], onDelete: Cascade)
  category    Category?       @relation(fields: [categoryId], references: [id], onDelete: SetNull)
  images      ProductImage[]
  reservations InventoryReservation[]
  orderItems  OrderItem[]

  @@unique([storeId, slug])
}

model ProductImage {
  id         String   @id @default(uuid())
  productId  String
  imageUrl   String
  storageKey String
  sortOrder  Int      @default(0)
  createdAt  DateTime @default(now())

  product    Product @relation(fields: [productId], references: [id], onDelete: Cascade)
}

model Order {
  id              String   @id @default(uuid())
  storeId         String
  orderNumber     String   @unique
  customerName    String
  customerEmail   String
  customerPhone   String
  deliveryAddress String
  subtotal        Int
  deliveryFee     Int      @default(0)
  total           Int
  paymentStatus   String   @default("pending") // pending, paid, failed, refunded
  orderStatus     String   @default("pending") // pending, processing, shipped, delivered, cancelled
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt

  store           Store       @relation(fields: [storeId], references: [id], onDelete: Cascade)
  items           OrderItem[]
  payments        Payment[]
  reservations    InventoryReservation[]
  delivery        Delivery?
}

model OrderItem {
  id          String   @id @default(uuid())
  orderId     String
  productId   String?
  productName String
  unitPrice   Int
  quantity    Int
  createdAt   DateTime @default(now())

  order       Order   @relation(fields: [orderId], references: [id], onDelete: Cascade)
  product     Product? @relation(fields: [productId], references: [id], onDelete: SetNull)
}

model Payment {
  id        String    @id @default(uuid())
  orderId   String
  provider  String    @default("paystack")
  reference String    @unique
  amount    Int
  currency  String    @default("NGN")
  status    String    @default("pending") // pending, success, failed, refunded
  paidAt    DateTime?
  createdAt DateTime  @default(now())

  order     Order     @relation(fields: [orderId], references: [id], onDelete: Cascade)
}

model InventoryReservation {
  id        String   @id @default(uuid())
  orderId   String
  productId String
  quantity  Int
  expiresAt DateTime
  status    String   @default("active") // active, confirmed, released
  createdAt DateTime @default(now())

  order     Order   @relation(fields: [orderId], references: [id], onDelete: Cascade)
  product   Product @relation(fields: [productId], references: [id], onDelete: Cascade)

  @@index([productId])
  @@index([expiresAt])
  @@index([status])
}

model Delivery {
  id               String   @id @default(uuid())
  orderId          String   @unique
  deliveryMethod   String?
  deliveryProvider String?
  trackingNumber   String?
  status           String   @default("pending") // pending, processing, shipped, delivered, cancelled
  notes            String?
  createdAt        DateTime @default(now())
  updatedAt        DateTime @updatedAt

  order            Order    @relation(fields: [orderId], references: [id], onDelete: Cascade)
}

model AdminActivityLog {
  id        String   @id @default(uuid())
  storeId   String
  userId    String
  action    String
  details   Json?
  createdAt DateTime @default(now())

  store     Store @relation(fields: [storeId], references: [id], onDelete: Cascade)
  user      User  @relation(fields: [userId], references: [id], onDelete: Cascade)
}

model WebhookEvent {
  id        String   @id @default(uuid())
  provider  String
  eventId   String
  eventType String
  processed Boolean  @default(false)
  createdAt DateTime @default(now())

  @@unique([provider, eventId])
}
```

## 9. Order Lifecycle

Support a clear order lifecycle. Keep payment status separate from fulfilment status.

### Payment status
At minimum:
- `pending`
- `paid`
- `failed`
- `refunded`

### Order status
At minimum:
- `pending`
- `processing`
- `shipped`
- `delivered`
- `cancelled`

The application should not mark an order as paid merely because the customer reaches a success page.

## 10. Paystack Payment Requirements

Use Paystack as the payment provider.

The payment process must be initiated and verified on the server. The browser must never be allowed to declare a transaction successful.

### Expected payment flow
1. Customer submits the guest checkout form.
2. The server validates the submitted product IDs and quantities.
3. The server retrieves authoritative prices and inventory from the database using Prisma.
4. The server calculates subtotal, delivery fee, and total using Prisma transaction.
5. The server creates a pending order, order-item snapshots, and inventory reservations using a Prisma transaction with row locking.
6. The server initializes a Paystack transaction using the correct amount in kobo, customer email, a unique reference, and appropriate metadata/callback details.
7. The customer completes payment through Paystack.
8. The application receives the customer redirect and/or Paystack webhook.
9. The server verifies the webhook signature and independently verifies the transaction with Paystack.
10. The server checks reference, successful status, expected amount, currency, and association with the pending order.
11. The server confirms payment and inventory in an idempotent Prisma transaction.
12. The customer and authorized store administrators receive appropriate confirmation (via Resend email).
13. The order becomes available for fulfilment.

### Security and reliability requirements
- Keep the Paystack secret key server-side only.
- Verify webhook signatures using the official Paystack method and the raw request body.
- Verify transactions server-to-server with Paystack.
- Confirm that the reference belongs to the expected pending order.
- Confirm amount and currency match the server-calculated order total.
- Process each successful transaction only once (check webhook_events table).
- Handle duplicate, delayed, failed, and out-of-order webhook deliveries safely.
- Do not trust query parameters or the customer redirect as proof of payment.
- Never deduct stock twice when a webhook is retried.
- Do not expose secret keys or privileged database credentials to the browser.

## 11. Guest Checkout and Customer Experience

Customer accounts are not required.

Collect only the information needed to process and deliver an order:
- Full name
- Email address
- Phone number
- Delivery address
- City/area and any necessary delivery instructions
- Delivery method, if multiple methods are offered

The customer should receive a clear order number and confirmation after payment has been verified. Provide a safe way to view order status, such as a non-guessable order tracking token or a verified email/phone lookup flow.

Do not expose private customer data through public product APIs.

## 12. Admin Dashboard Capabilities

Integrate backend functionality into the existing application using its current design conventions. Do not redesign the customer-facing frontend.

The admin experience should be responsive and usable by non-technical people on mobile devices.

Provide the following functional areas:

### Overview
- Total orders
- Paid orders
- Sales/revenue summary
- Orders awaiting processing
- Recently created orders
- Low-stock or unavailable product indicators

### Products
- View and search products
- Add a product
- Upload and reorder product images
- Edit product information and price
- Set quantity
- Publish/unpublish products
- Archive products
- Identify sold and reserved products

### Orders
- View and search orders
- Filter by payment and fulfilment status
- Open order details
- View customer and delivery information
- View payment reference and verified payment state
- Update fulfilment status
- Add internal notes where appropriate

### Inventory
- View available, reserved, sold, and archived products
- View quantities
- Identify low-stock items
- Prevent accidental overselling

### Team and Settings
- Invite and manage staff
- Assign permitted roles
- Disable or remove team access
- Configure store information and delivery settings
- Review important activity logs

## 13. Security Requirements

Security is a core requirement, not a final optional task.

### Database and authorization
- No Row Level Security (self-hosted PostgreSQL) - implement server-side checks instead.
- Apply least-privilege permissions in application middleware.
- Restrict administrative records to authenticated store members.
- Enforce role permissions on the server using middleware.
- Public visitors should only be able to read published, available product information.
- Customers must not directly modify product prices, inventory, payment records, or administrative data.
- Do not permit public insertion of arbitrary orders or payment confirmations.
- Use trusted server-side operations for checkout and payment processing.
- Restrict access to customer details, order records, and payment records.
- Never trust client-supplied store IDs or roles without checking membership.

### Secrets and environment variables
Keep all privileged credentials server-side. Examples include:
- Database connection string
- NextAuth.js secret
- Cloudflare R2 access key and secret
- Paystack secret key
- Resend API key

Only public, intentionally publishable configuration may be exposed to the browser. Never prefix secret credentials with `NEXT_PUBLIC_`.

### Input validation
Validate all server inputs using Zod or similar:
- Product names and descriptions
- Prices and quantities
- Image file types and sizes
- Product and category IDs
- Customer contact details
- Delivery information
- Order quantities
- Payment references
- Administrative actions

### Operational security
- Add rate limiting to sensitive public endpoints.
- Avoid leaking secrets or private customer information in logs.
- Use secure authentication sessions with httpOnly cookies.
- Protect against unauthorized role changes and privilege escalation.
- Use HTTPS in production (Let's Encrypt).
- Keep dependencies and database migrations under version control.
- Provide a safe backup and recovery strategy.
- Regular security updates on VPS.

## 14. Notifications

Use Resend (free tier) for email notifications.

At minimum, notify the store administrators when a payment is verified and a new paid order is ready for processing.

Notify customers when:
- Payment is confirmed.
- An order is dispatched, if delivery updates are supported.
- An order is delivered, if delivery updates are supported.

Notifications should be retried safely and should not create duplicate orders or payment actions.

## 15. Implementation Approach

### Step 1: Set up VPS
- Provision VPS (DigitalOcean recommended)
- Install Docker and Docker Compose
- Configure firewall (UFW)
- Set up SSH key authentication
- Install Nginx and Certbot

### Step 2: Set up database with Prisma
- Install Prisma CLI
- Configure Prisma schema
- Run migrations
- Seed initial data (store, categories, owner user)

### Step 3: Implement authentication with NextAuth.js
- Set up NextAuth.js v5
- Configure Credentials provider
- Implement role-based middleware
- Create login page
- Create initial owner user via seed script

### Step 4: Implement product management
- Implement Prisma-based product CRUD operations
- Implement Cloudflare R2 image upload
- Connect the existing storefront to database products
- Preserve the existing UI and interaction patterns

### Step 5: Implement inventory and order creation
- Implement concurrency-safe stock checks with Prisma transactions
- Implement server-authoritative checkout calculations
- Create orders and immutable order-item snapshots
- Implement reservation expiry and recovery handling

### Step 6: Integrate Paystack
- Implement transaction initialization
- Implement webhook signature validation
- Implement server-side transaction verification
- Implement idempotent payment processing
- Confirm stock only after verified successful payment

### Step 7: Complete administration
- Implement order management
- Implement fulfilment and delivery updates
- Implement team management
- Implement useful overview metrics and activity logs
- Add customer and administrator notifications via Resend

### Step 8: Docker deployment
- Create Dockerfile for Next.js app
- Create docker-compose.yml for PostgreSQL and app
- Configure environment variables
- Set up CI/CD (GitHub Actions) for deployment

### Step 9: Production deployment
- Deploy to VPS
- Configure Nginx reverse proxy
- Set up SSL with Let's Encrypt
- Configure PM2 or Docker orchestration
- Set up automated backups
- Test the full workflow

## 16. Environment Variables Required

```bash
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/ecommerce"

# NextAuth.js
NEXTAUTH_SECRET="your-secret-key"
NEXTAUTH_URL="https://your-domain.com"

# Cloudflare R2
CLOUDFLARE_R2_ACCOUNT_ID="your-account-id"
CLOUDFLARE_R2_ACCESS_KEY_ID="your-access-key-id"
CLOUDFLARE_R2_SECRET_ACCESS_KEY="your-secret-access-key"
CLOUDFLARE_R2_BUCKET_NAME="your-bucket-name"
NEXT_PUBLIC_R2_PUBLIC_URL="https://your-r2-public-url"

# Paystack
NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY="your-public-key"
PAYSTACK_SECRET_KEY="your-secret-key"

# Resend (Email)
RESEND_API_KEY="your-resend-api-key"
RESEND_FROM_EMAIL="noreply@your-domain.com"

# App
NODE_ENV="production"
PORT="3000"
```

## 17. Final Definition of Done

The project is ready for handover when a non-technical owner can sign in, upload a product from a phone, set its price and quantity, publish it, receive a customer's paid order, see the payment status, and update delivery progress without needing a developer.

A customer must be able to purchase as a guest. A unique product must not be sold twice. Every payment must be verified by the server. Every administrative action must be protected by the appropriate permissions.

The system must be deployed on a VPS with automated backups, SSL, and process management, costing $5-30/month to operate.
