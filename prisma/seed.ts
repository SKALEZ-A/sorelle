import { createRequire } from 'node:module'
const require = createRequire(import.meta.url)
const { PrismaClient } = require('@prisma/client')
const { PrismaPg } = require('@prisma/adapter-pg')
import { Pool } from 'pg'
import bcrypt from 'bcryptjs'

const pool = new Pool({ connectionString: process.env.DATABASE_URL! })
const adapter = new PrismaPg(pool)
const prisma = new PrismaClient({ adapter })

async function main() {
  console.log('🌱 Starting database seed...')

  // Create store
  const store = await prisma.store.upsert({
    where: { id: 'default-store' },
    update: {},
    create: {
      id: 'default-store',
      name: 'Sorelle',
      currency: 'NGN',
    },
  })
  console.log('✅ Store created:', store.name)

  // Create owner user
  const hashedPassword = await bcrypt.hash('admin123', 10)
  const owner = await prisma.user.upsert({
    where: { email: 'admin@sorelle.com' },
    update: {},
    create: {
      email: 'admin@sorelle.com',
      password: hashedPassword,
      name: 'Store Owner',
      role: 'owner',
    },
  })
  console.log('✅ Owner user created:', owner.email)

  // Connect owner to store
  const storeMember = await prisma.storeMember.upsert({
    where: {
      storeId_userId: {
        storeId: store.id,
        userId: owner.id,
      },
    },
    update: {},
    create: {
      storeId: store.id,
      userId: owner.id,
      role: 'owner',
    },
  })
  console.log('✅ Store member created:', storeMember.role)

  // Create categories
  const categories = [
    { name: 'Tops & Blouses', slug: 'tops-blouses' },
    { name: 'Dresses', slug: 'dresses' },
    { name: 'Bottoms', slug: 'bottoms' },
    { name: 'Sets', slug: 'sets' },
    { name: 'Lashes', slug: 'lashes' },
    { name: 'Accessories', slug: 'accessories' },
    { name: 'Beauty', slug: 'beauty' },
  ]

  for (const category of categories) {
    await prisma.category.upsert({
      where: {
        storeId_slug: {
          storeId: store.id,
          slug: category.slug,
        },
      },
      update: {},
      create: {
        storeId: store.id,
        name: category.name,
        slug: category.slug,
      },
    })
  }
  console.log('✅ Categories created:', categories.length)

  console.log('🎉 Seed completed successfully!')
  console.log('📝 Login credentials:')
  console.log('   Email: admin@sorelle.com')
  console.log('   Password: admin123')
  console.log('⚠️  Please change the password after first login!')
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
