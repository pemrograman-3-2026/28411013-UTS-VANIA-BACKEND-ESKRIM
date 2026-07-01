const express = require('express');
const router = express.Router();
const {
  getAllPelanggan,
  getPelangganById,
  createPelanggan,
  updatePelanggan,
  deletePelanggan,
} = require('../controllers/pelanggan.controller.js');
const { verifyToken, isAdmin } = require('../middleware/auth.middleware.js');

// Data pelanggan adalah data master, hanya admin yang boleh kelola
router.get('/', verifyToken, isAdmin, getAllPelanggan);
router.get('/:id', verifyToken, isAdmin, getPelangganById);
router.post('/', verifyToken, isAdmin, createPelanggan);
router.put('/:id', verifyToken, isAdmin, updatePelanggan);
router.delete('/:id', verifyToken, isAdmin, deletePelanggan);

module.exports = router;
