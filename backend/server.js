// backend/server.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/authRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));



// Servir arquivos estáticos (frontend)
app.use(express.static('../frontend'));

// Rotas da API
app.use('/api/auth', authRoutes);



// Rota raiz
app.get('/api', (req, res) => {
  res.json({ 
    message: 'API Sistema de Login',
    version: '1.0.0',
    endpoints: {
      register: 'POST /api/auth/register',
      login: 'POST /api/auth/login',
      profile: 'GET /api/auth/profile',
      users: 'GET /api/auth/users',
      update: 'PUT /api/auth/users/:id',
      delete: 'DELETE /api/auth/users/:id'
    }
  });
});


// Tratamento de erros 404
app.use((req, res) => {
  res.status(404).json({ error: 'Rota não encontrada' });
});


// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
  console.log(`📡 API disponível em http://localhost:${PORT}/api`);
  console.log(`🌐 Frontend disponível em http://localhost:${PORT}`);
});