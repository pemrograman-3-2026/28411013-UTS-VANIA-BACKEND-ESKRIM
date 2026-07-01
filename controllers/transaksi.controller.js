const prisma = require('../lib/prisma');

const generateKodeTransaksi = () => {
  const now = new Date();
  const stamp = now.toISOString().replace(/[-:.TZ]/g, '').slice(0, 14);
  const random = Math.floor(Math.random() * 900 + 100);
  return `TRX-${stamp}-${random}`;
};

// GET /api/transaksi
// Admin lihat semua, User cuma lihat transaksi miliknya sendiri
const getAllTransaksi = async (req, res) => {
  try {
    const isAdmin = req.user.role === 'ADMIN';

    const transaksi = await prisma.transaksi.findMany({
      where: isAdmin ? undefined : { userId: req.user.id },
      include: {
        pelanggan: true,
        transaksiitem: { include: { produk: true } },
      },
      orderBy: { id: 'desc' },
    });

    res.json({ success: true, data: transaksi });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/transaksi/:id
const getTransaksiById = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const isAdmin = req.user.role === 'ADMIN';

    const transaksi = await prisma.transaksi.findUnique({
      where: { id },
      include: {
        pelanggan: true,
        transaksiitem: { include: { produk: true } },
      },
    });

    if (!transaksi) {
      return res.status(404).json({ success: false, message: 'Transaksi tidak ditemukan' });
    }

    if (!isAdmin && transaksi.userId !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Kamu tidak punya akses ke transaksi ini' });
    }

    res.json({ success: true, data: transaksi });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// POST /api/transaksi
// Admin: body { pelangganId, status, items: [{ produkId, jumlah }] }
// User : body { items: [{ produkId, jumlah }] } -> otomatis pakai pelanggan & user miliknya sendiri
const createTransaksi = async (req, res) => {
  try {
    const isAdmin = req.user.role === 'ADMIN';
    const { status, items } = req.body;
    let pelangganId = isAdmin ? req.body.pelangganId : req.user.pelangganId;
    const userId = isAdmin ? (req.body.userId || null) : req.user.id;

    if (!pelangganId) {
      return res.status(400).json({ success: false, message: 'Pelanggan wajib dipilih' });
    }

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ success: false, message: 'Minimal 1 produk harus ditambahkan ke transaksi' });
    }

    pelangganId = parseInt(pelangganId);
    const pelanggan = await prisma.pelanggan.findUnique({ where: { id: pelangganId } });
    if (!pelanggan) {
      return res.status(404).json({ success: false, message: 'Pelanggan tidak ditemukan' });
    }

    const result = await prisma.$transaction(async (tx) => {
      let totalHarga = 0;
      const itemsToCreate = [];

      for (const item of items) {
        const produkId = parseInt(item.produkId);
        const jumlah = parseInt(item.jumlah);

        if (!produkId || !jumlah || jumlah <= 0) {
          throw new Error('Data item transaksi tidak valid');
        }

        const produk = await tx.produk.findUnique({ where: { id: produkId } });
        if (!produk) {
          throw new Error(`Produk dengan id ${produkId} tidak ditemukan`);
        }
        if (produk.stok < jumlah) {
          throw new Error(`Stok ${produk.nama} tidak mencukupi (sisa ${produk.stok})`);
        }

        const subtotal = produk.harga * jumlah;
        totalHarga += subtotal;

        itemsToCreate.push({ produkId, jumlah, subtotal });

        await tx.produk.update({
          where: { id: produkId },
          data: { stok: produk.stok - jumlah, updatedAt: new Date() },
        });
      }

      const transaksi = await tx.transaksi.create({
        data: {
          kodeTransaksi: generateKodeTransaksi(),
          pelangganId,
          userId,
          totalHarga,
          tanggal: new Date(),
          status: status || (isAdmin ? 'selesai' : 'pending'),
          transaksiitem: { create: itemsToCreate },
        },
        include: {
          pelanggan: true,
          transaksiitem: { include: { produk: true } },
        },
      });

      return transaksi;
    });

    res.status(201).json({ success: true, message: 'Transaksi berhasil dibuat', data: result });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// PUT /api/transaksi/:id (hanya admin, untuk ubah status)
const updateStatusTransaksi = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ success: false, message: 'Status wajib diisi' });
    }

    const transaksi = await prisma.transaksi.update({
      where: { id },
      data: { status },
      include: {
        pelanggan: true,
        transaksiitem: { include: { produk: true } },
      },
    });

    res.json({ success: true, message: 'Status transaksi berhasil diperbarui', data: transaksi });
  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({ success: false, message: 'Transaksi tidak ditemukan' });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};

// DELETE /api/transaksi/:id (hanya admin, mengembalikan stok produk)
const deleteTransaksi = async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    await prisma.$transaction(async (tx) => {
      const transaksi = await tx.transaksi.findUnique({
        where: { id },
        include: { transaksiitem: true },
      });

      if (!transaksi) {
        throw Object.assign(new Error('Transaksi tidak ditemukan'), { code: 'NOT_FOUND' });
      }

      for (const item of transaksi.transaksiitem) {
        await tx.produk.update({
          where: { id: item.produkId },
          data: { stok: { increment: item.jumlah }, updatedAt: new Date() },
        });
      }

      await tx.transaksi.delete({ where: { id } });
    });

    res.json({ success: true, message: 'Transaksi berhasil dihapus dan stok dikembalikan' });
  } catch (error) {
    if (error.code === 'NOT_FOUND') {
      return res.status(404).json({ success: false, message: error.message });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getAllTransaksi,
  getTransaksiById,
  createTransaksi,
  updateStatusTransaksi,
  deleteTransaksi,
};
