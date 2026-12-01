const { Client, Pool } = require('pg');
const { PrismaPg } = require('@prisma/adapter-pg');
const { PrismaClient } = require('@prisma/client');

const cs = 'postgresql://sorelle_user:Oludb1@2.25.20.49:5432/sorelle_db';

(async () => {
  // 1. raw pg Pool
  try {
    const pool = new Pool({ connectionString: cs });
    const r = await pool.query('SELECT 1 AS ok');
    console.log('RAW PG POOL OK:', JSON.stringify(r.rows));
    await pool.end();
  } catch (e) {
    console.error('RAW PG POOL FAIL:', e.message);
  }

  // 2. PrismaPg adapter
  try {
    const adapter = new PrismaPg({ connectionString: cs });
    const prisma = new PrismaClient({ adapter });
    const stores = await prisma.store.findMany();
    console.log('PRISMA ADAPTER OK, stores:', stores.length);
    await prisma.$disconnect();
  } catch (e) {
    console.error('PRISMA ADAPTER FAIL:', e.code, e.message);
  }
})();
