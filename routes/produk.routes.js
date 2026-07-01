const express = require('express');
const router = express.Router();
const {
  getAllProduk,
  getProdukById,
  createProduk,
  updateProduk,
  deleteProduk,
} = require('../controllers/produk.controller.js');
const { verifyToken, isAdmin } = require('../middleware/auth.middleware.js');
const upload = require('../middleware/upload.middleware.js');

// Semua orang (admin & user, sudah login) boleh lihat produk
router.get('/', verifyToken, getAllProduk);
router.get('/:id', verifyToken, getProdukById);

// Hanya admin yang boleh kelola produk (termasuk upload/ganti gambar)
router.post('/', verifyToken, isAdmin, upload.single('gambar'), createProduk);
router.put('/:id', verifyToken, isAdmin, upload.single('gambar'), updateProduk);
router.delete('/:id', verifyToken, isAdmin, deleteProduk);

module.exports = router;
