// Jalankan dengan: node prisma/seed.js
// Membuat akun admin default kalau belum ada.
const bcrypt = require('bcrypt');
const prisma = require('../lib/prisma');

async function main() {
  const email = 'admin@eskrim.com';
  const password = 'admin123';

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    console.log('Akun admin sudah ada:', email);
    return;
  }

  const hashed = await bcrypt.hash(password, 10);
  await prisma.user.create({
    data: {
      nama: 'Administrator',
      email,
      password: hashed,
      role: 'ADMIN',
    },
  });

  console.log('Akun admin berhasil dibuat!');
  console.log('Email   :', email);
  console.log('Password:', password);
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
