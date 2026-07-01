const express = require('express');
const router = express.Router();
const { getSummary } = require('../controllers/dashboard.controller.js');
const { verifyToken, isAdmin } = require('../middleware/auth.middleware.js');

router.get('/', verifyToken, isAdmin, getSummary);

module.exports = router;
