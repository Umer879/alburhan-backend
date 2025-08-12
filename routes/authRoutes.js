const express = require('express');
const router = express.Router();
const { login } = require('../controllers/authController');
const authMiddleware = require('../middleware/auth');

// ✅ Public route (NO middleware on login)
router.post('/login', login);


module.exports = router;
