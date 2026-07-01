const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const prisma = require('../lib/prisma');
const { JWT_SECRET } = require('../middleware/auth.middleware');

const buildToken = (user) => {
  return jwt.sign(
    {
      id: user.id,
      nama: user.nama,
      email: user.email,
      role: user.role,
      pelangganId: user.pelangganId,
    },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
};

const sanitizeUser = (user) => {
  const { password, ...rest } = user;
  return rest;
};

// POST /api/auth/register  (selalu jadi role USER)
// body: { nama, email, password, telepon, alamat }
const register = async (req, res) => {
  try {
    const { nama, email, password, telepon, alamat } = req.body;

    if (!nama || !email || !password || !telepon || !alamat) {
      return res.status(400).json({ success: false, message: 'Nama, email, password, telepon, dan alamat wajib diisi' });
    }

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return res.status(400).json({ success: false, message: 'Email sudah terdaftar' });
    }

    const hashed = await bcrypt.hash(password, 10);

    const result = await prisma.$transaction(async (tx) => {
      const pelanggan = await tx.pelanggan.create({
        data: { nama, email, telepon, alamat, createdAt: new Date() },
      });

      const user = await tx.user.create({
        data: {
          nama,
          email,
          password: hashed,
          role: 'USER',
          pelangganId: pelanggan.id,
        },
      });

      return user;
    });

    const token = buildToken(result);
    res.status(201).json({ success: true, message: 'Registrasi berhasil', data: { token, user: sanitizeUser(result) } });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// POST /api/auth/login
// body: { email, password }
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email dan password wajib diisi' });
    }

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return res.status(401).json({ success: false, message: 'Email atau password salah' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Email atau password salah' });
    }

    const token = buildToken(user);
    res.json({ success: true, message: 'Login berhasil', data: { token, user: sanitizeUser(user) } });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/auth/me
const me = async (req, res) => {
  try {
    const user = await prisma.user.findUnique({ where: { id: req.user.id } });
    if (!user) {
      return res.status(404).json({ success: false, message: 'User tidak ditemukan' });
    }
    res.json({ success: true, data: sanitizeUser(user) });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { register, login, me };
