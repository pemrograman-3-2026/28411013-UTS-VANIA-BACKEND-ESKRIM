require('dotenv').config();
const { PrismaMariaDb } = require('@prisma/adapter-mariadb');
const { PrismaClient } = require('../prisma/generated/prisma/client.js');

// Prisma 7 (WASM query compiler) needs a driver adapter instead of connecting
// directly from the schema `url`. We build that adapter from DATABASE_URL so
// there is only one place (.env) to configure the database connection.
function parseDatabaseUrl(connectionString) {
  if (!connectionString) {
    throw new Error('DATABASE_URL tidak ditemukan di file .env');
  }

  const url = new URL(connectionString);

  return {
    host: url.hostname,
    port: url.port ? Number(url.port) : 3306,
    user: decodeURIComponent(url.username || 'root'),
    password: decodeURIComponent(url.password || ''),
    database: url.pathname.replace(/^\//, ''),
  };
}

const adapter = new PrismaMariaDb(parseDatabaseUrl(process.env.DATABASE_URL));

const prisma = new PrismaClient({ adapter });

module.exports = prisma;
