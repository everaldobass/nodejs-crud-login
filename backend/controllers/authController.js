// backend/controllers/authController.js
const User = require('../models/User');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'sua_chave_secreta_aqui_mude_em_producao';

class AuthController {
  // Registrar novo usuário
  static async register(req, res) {
    try {
      const { name, email, password } = req.body;

      // Validações
      if (!name || !email || !password) {
        return res.status(400).json({ 
          error: 'Todos os campos são obrigatórios' 
        });
      }

      if (password.length < 6) {
        return res.status(400).json({ 
          error: 'A senha deve ter no mínimo 6 caracteres' 
        });
      }

      // Verificar se usuário já existe
      const existingUser = await User.findByEmail(email);
      if (existingUser) {
        return res.status(400).json({ 
          error: 'Email já cadastrado' 
        });
      }

      // Criar usuário
      const user = await User.create(name, email, password);

      // Gerar token
      const token = jwt.sign({ id: user.id }, JWT_SECRET, { expiresIn: '7d' });

      res.status(201).json({
        message: 'Usuário criado com sucesso',
        user: { id: user.id, name: user.name, email: user.email },
        token
      });
    } catch (error) {
      console.error('Erro no registro:', error);
      res.status(500).json({ error: 'Erro ao criar usuário' });
    }
  }

  // Login
  static async login(req, res) {
    try {
      const { email, password } = req.body;

      // Validações
      if (!email || !password) {
        return res.status(400).json({ 
          error: 'Email e senha são obrigatórios' 
        });
      }


      // Buscar usuário
      const user = await User.findByEmail(email);
      if (!user) {
        return res.status(401).json({ 
          error: 'Credenciais inválidas' 
        });
      }


      // Verificar senha
      const isValidPassword = await User.verifyPassword(password, user.password);
      if (!isValidPassword) {
        return res.status(401).json({ 
          error: 'Credenciais inválidas' 
        });
      }


      // Gerar token
      const token = jwt.sign({ id: user.id }, JWT_SECRET, { expiresIn: '7d' });

      res.json({
        message: 'Login realizado com sucesso',
        user: { id: user.id, name: user.name, email: user.email },
        token
      });
    } catch (error) {
      console.error('Erro no login:', error);
      res.status(500).json({ error: 'Erro ao fazer login' });
    }
  }



  // Buscar todos os usuários (protegido)
  static async getAllUsers(req, res) {
    try {
      const users = await User.findAll();
      res.json({ users });
    } catch (error) {
      console.error('Erro ao buscar usuários:', error);
      res.status(500).json({ error: 'Erro ao buscar usuários' });
    }
  }



  // Buscar perfil do usuário autenticado
  static async getProfile(req, res) {
    try {
      const user = await User.findById(req.userId);
      if (!user) {
        return res.status(404).json({ error: 'Usuário não encontrado' });
      }
      res.json({ user });
    } catch (error) {
      console.error('Erro ao buscar perfil:', error);
      res.status(500).json({ error: 'Erro ao buscar perfil' });
    }
  }


  // Atualizar usuário
  static async updateUser(req, res) {
    try {
      const { id } = req.params;
      const { name, email } = req.body;



      // Verificar se é o próprio usuário
      if (req.userId !== parseInt(id)) {
        return res.status(403).json({ 
          error: 'Você não tem permissão para atualizar este usuário' 
        });
      }

      const user = await User.update(id, name, email);
      res.json({ message: 'Usuário atualizado com sucesso', user });
    } catch (error) {
      console.error('Erro ao atualizar usuário:', error);
      res.status(500).json({ error: 'Erro ao atualizar usuário' });
    }
  }


  // Deletar usuário
  static async deleteUser(req, res) {
    try {
      const { id } = req.params;

      
      // Verificar se é o próprio usuário
      if (req.userId !== parseInt(id)) {
        return res.status(403).json({ 
          error: 'Você não tem permissão para deletar este usuário' 
        });
      }

      await User.delete(id);
      res.json({ message: 'Usuário deletado com sucesso' });
    } catch (error) {
      console.error('Erro ao deletar usuário:', error);
      res.status(500).json({ error: 'Erro ao deletar usuário' });
    }
  }
}

module.exports = AuthController;