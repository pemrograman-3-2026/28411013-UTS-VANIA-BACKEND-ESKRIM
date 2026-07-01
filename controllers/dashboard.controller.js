const prisma = require('../lib/prisma');

// GET /api/dashboard
const getSummary = async (req, res) => {
  try {
    const [totalPelanggan, totalProduk, totalTransaksi, transaksiList, produkStokMenipis] = await Promise.all([
      prisma.pelanggan.count(),
      prisma.produk.count(),
      prisma.transaksi.count(),
      prisma.transaksi.findMany({ select: { totalHarga: true } }),
      prisma.produk.findMany({
        where: { stok: { lte: 5 } },
        orderBy: { stok: 'asc' },
        take: 5,
      }),
    ]);

    const totalPendapatan = transaksiList.reduce((sum, t) => sum + t.totalHarga, 0);

    const transaksiTerbaru = await prisma.transaksi.findMany({
      include: { pelanggan: true },
      orderBy: { id: 'desc' },
      take: 5,
    });

    res.json({
      success: true,
      data: {
        totalPelanggan,
        totalProduk,
        totalTransaksi,
        totalPendapatan,
        produkStokMenipis,
        transaksiTerbaru,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getSummary };
