const express = require('express');
const userController = require('../controllers/user.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const { requireRole } = require('../middlewares/role.middleware');

const router = express.Router();

router.get('/', authMiddleware, requireRole('admin'), userController.index);
router.post('/', authMiddleware, requireRole('admin'), userController.store);

module.exports = router;