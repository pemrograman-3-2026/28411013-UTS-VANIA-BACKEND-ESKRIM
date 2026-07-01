const express = require('express');
const router = express.Router();
const {
  getAllTransaksi,
  getTransaksiById,
  createTransaksi,
  updateStatusTransaksi,
  deleteTransaksi,
} = require('../controllers/transaksi.controller.js');
const { verifyToken, isAdmin } = require('../middleware/auth.middleware.js');

// Admin & User (sudah login) boleh lihat & buat transaksi (User cuma buat/lihat miliknya sendiri)
router.get('/', verifyToken, getAllTransaksi);
router.get('/:id', verifyToken, getTransaksiById);
router.post('/', verifyToken, createTransaksi);

// Hanya admin yang boleh ubah status & hapus transaksi
router.put('/:id', verifyToken, isAdmin, updateStatusTransaksi);
router.delete('/:id', verifyToken, isAdmin, deleteTransaksi);

module.exports = router;
