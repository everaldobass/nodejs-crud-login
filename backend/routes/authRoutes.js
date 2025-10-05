// backend/routes/authRoutes.js
const express = require('express');
const router = express.Router();
const AuthController = require('../controllers/authController');
const authMiddleware = require('../middleware/auth');


// Rotas públicas
router.post('/register', AuthController.register);
router.post('/login', AuthController.login);



// Rotas protegidas (requerem autenticação)
router.get('/profile', authMiddleware, AuthController.getProfile);
router.get('/users', authMiddleware, AuthController.getAllUsers);
router.put('/users/:id', authMiddleware, AuthController.updateUser);
router.delete('/users/:id', authMiddleware, AuthController.deleteUser);

module.exports = router;