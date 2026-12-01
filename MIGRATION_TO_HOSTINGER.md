# Project Architecture Migration: Supabase to Hostinger

This project is in the process of migrating from a Supabase-based backend to a self-hosted environment using Hostinger.

## Current State
- The project originally used Supabase for database (PostgreSQL) and Auth.
- We have currently disabled Supabase database integration in favor of local `fallbackProducts` for UI development and testing.

## Target Architecture (Hostinger Stack)
- **Web Host/Backend:** Hostinger VPS
- **Database:** PostgreSQL on Hostinger VPS
- **Storage:** Cloudflare R2 (for product images)
- **Authentication:** Custom backend implementation (e.g., NextAuth.js with custom database adapter)
- **Payments:** Paystack

## Requirements for Hostinger Integration

To complete this migration, you will need the following information from your Hostinger account. Please provide these when you are ready to configure the production environment:

### 1. PostgreSQL Database Details (Hostinger)
You need to create a new database on your Hostinger dashboard and provide:
- **Host:** (Usually `localhost` if on the same VPS, or the IP of your database server)
- **Port:** (Typically `5432`)
- **Database Name:**
- **Username:**
- **Password:**
- **Database URL:** (In the format `postgresql://USER:PASSWORD@HOST:PORT/DB_NAME`)

### 2. VPS Access
- **SSH Access:** (IP address, SSH username/password or SSH key) to configure the server environment, install Node.js, and deploy the application.

### 3. Cloudflare R2 (Image Storage)
- **Account ID:**
- **Access Key ID:**
- **Secret Access Key:**
- **Bucket Name:**
- **Public URL/Domain:** (For serving images)

### 4. Paystack
- **Public Key:**
- **Secret Key:**

---
*Note for future agents: When resuming this task, do not attempt to use Supabase. Use these credentials to configure the environment variables and update `src/lib/db/` to use a standard PostgreSQL client instead of the Supabase SDK.*
