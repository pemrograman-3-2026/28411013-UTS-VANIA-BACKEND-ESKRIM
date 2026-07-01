const fs = require('fs');
const path = require('path');
const prisma = require('../lib/prisma');

const deleteImageFile = (gambarPath) => {
  if (!gambarPath) return;
  const fullPath = path.join(__dirname, '..', gambarPath);
  fs.unlink(fullPath, () => {}); // abaikan kalau file tidak ada
};

// GET /api/produk?q=keyword
const getAllProduk = async (req, res) => {
  try {
    const { q } = req.query;

    const produk = await prisma.produk.findMany({
      where: q
        ? {
            OR: [
              { nama: { contains: q } },
              { rasa: { contains: q } },
            ],
          }
        : undefined,
      orderBy: { id: 'desc' },
    });

    res.json({ success: true, data: produk });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/produk/:id
const getProdukById = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const produk = await prisma.produk.findUnique({ where: { id } });

    if (!produk) {
      return res.status(404).json({ success: false, message: 'Produk tidak ditemukan' });
    }

    res.json({ success: true, data: produk });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// POST /api/produk  (khusus admin, boleh sertakan file 'gambar')
const createProduk = async (req, res) => {
  try {
    const { nama, rasa, harga, stok, deskripsi } = req.body;

    if (!nama || !rasa || harga === undefined || stok === undefined || !deskripsi) {
      if (req.file) deleteImageFile(`/uploads/produk/${req.file.filename}`);
      return res.status(400).json({ success: false, message: 'Nama, rasa, harga, stok, dan deskripsi wajib diisi' });
    }

    const now = new Date();
    const gambar = req.file ? `/uploads/produk/${req.file.filename}` : null;

    const produk = await prisma.produk.create({
      data: {
        nama,
        rasa,
        harga: parseInt(harga),
        stok: parseInt(stok),
        deskripsi,
        gambar,
        createdAt: now,
        updatedAt: now,
      },
    });

    res.status(201).json({ success: true, message: 'Produk berhasil ditambahkan', data: produk });
  } catch (error) {
    if (req.file) deleteImageFile(`/uploads/produk/${req.file.filename}`);
    res.status(500).json({ success: false, message: error.message });
  }
};

// PUT /api/produk/:id  (khusus admin, boleh ganti file 'gambar')
const updateProduk = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { nama, rasa, harga, stok, deskripsi } = req.body;

    const existing = await prisma.produk.findUnique({ where: { id } });
    if (!existing) {
      if (req.file) deleteImageFile(`/uploads/produk/${req.file.filename}`);
      return res.status(404).json({ success: false, message: 'Produk tidak ditemukan' });
    }

    let gambar = existing.gambar;
    if (req.file) {
      deleteImageFile(existing.gambar);
      gambar = `/uploads/produk/${req.file.filename}`;
    }

    const produk = await prisma.produk.update({
      where: { id },
      data: {
        nama,
        rasa,
        harga: harga !== undefined ? parseInt(harga) : undefined,
        stok: stok !== undefined ? parseInt(stok) : undefined,
        deskripsi,
        gambar,
        updatedAt: new Date(),
      },
    });

    res.json({ success: true, message: 'Produk berhasil diperbarui', data: produk });
  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({ success: false, message: 'Produk tidak ditemukan' });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};

// DELETE /api/produk/:id  (khusus admin)
const deleteProduk = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const existing = await prisma.produk.findUnique({ where: { id } });

    await prisma.produk.delete({ where: { id } });

    if (existing) deleteImageFile(existing.gambar);

    res.json({ success: true, message: 'Produk berhasil dihapus' });
  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({ success: false, message: 'Produk tidak ditemukan' });
    }
    if (error.code === 'P2003') {
      return res.status(400).json({ success: false, message: 'Produk tidak bisa dihapus karena masih dipakai di transaksi' });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getAllProduk,
  getProdukById,
  createProduk,
  updateProduk,
  deleteProduk,
};
