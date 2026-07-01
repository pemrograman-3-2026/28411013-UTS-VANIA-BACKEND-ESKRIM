const prisma = require('../lib/prisma');

// GET /api/pelanggan?q=keyword
const getAllPelanggan = async (req, res) => {
  try {
    const { q } = req.query;

    const pelanggan = await prisma.pelanggan.findMany({
      where: q
        ? {
            OR: [
              { nama: { contains: q } },
              { email: { contains: q } },
              { telepon: { contains: q } },
            ],
          }
        : undefined,
      orderBy: { id: 'desc' },
    });

    res.json({ success: true, data: pelanggan });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/pelanggan/:id
const getPelangganById = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const pelanggan = await prisma.pelanggan.findUnique({
      where: { id },
      include: { transaksi: true },
    });

    if (!pelanggan) {
      return res.status(404).json({ success: false, message: 'Pelanggan tidak ditemukan' });
    }

    res.json({ success: true, data: pelanggan });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// POST /api/pelanggan
const createPelanggan = async (req, res) => {
  try {
    const { nama, email, telepon, alamat } = req.body;

    if (!nama || !email || !telepon || !alamat) {
      return res.status(400).json({ success: false, message: 'Nama, email, telepon, dan alamat wajib diisi' });
    }

    const pelanggan = await prisma.pelanggan.create({
      data: { nama, email, telepon, alamat, createdAt: new Date() },
    });

    res.status(201).json({ success: true, message: 'Pelanggan berhasil ditambahkan', data: pelanggan });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// PUT /api/pelanggan/:id
const updatePelanggan = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { nama, email, telepon, alamat } = req.body;

    const pelanggan = await prisma.pelanggan.update({
      where: { id },
      data: { nama, email, telepon, alamat },
    });

    res.json({ success: true, message: 'Pelanggan berhasil diperbarui', data: pelanggan });
  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({ success: false, message: 'Pelanggan tidak ditemukan' });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};

// DELETE /api/pelanggan/:id
const deletePelanggan = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    await prisma.pelanggan.delete({ where: { id } });
    res.json({ success: true, message: 'Pelanggan berhasil dihapus' });
  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({ success: false, message: 'Pelanggan tidak ditemukan' });
    }
    if (error.code === 'P2003') {
      return res.status(400).json({ success: false, message: 'Pelanggan tidak bisa dihapus karena masih memiliki transaksi' });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getAllPelanggan,
  getPelangganById,
  createPelanggan,
  updatePelanggan,
  deletePelanggan,
};
