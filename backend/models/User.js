// backend/models/User.js
const db = require('../config/database');
const bcrypt = require('bcryptjs');



class User {
  // Criar novo usuário
  static async create(name, email, password) {
    try {
      const hashedPassword = await bcrypt.hash(password, 10);
      const result = await db.runAsync(
        'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
        [name, email, hashedPassword]
      );
      return { id: result.lastID, name, email };
    } catch (error) {
      throw error;
    }
  }



  // Buscar usuário por email
  static async findByEmail(email) {
    try {
      const user = await db.getAsync(
        'SELECT * FROM users WHERE email = ?',
        [email]
      );
      return user;
    } catch (error) {
      throw error;
    }
  }



  // Buscar usuário por ID
  static async findById(id) {
    try {
      const user = await db.getAsync(
        'SELECT id, name, email, created_at FROM users WHERE id = ?',
        [id]
      );
      return user;
    } catch (error) {
      throw error;
    }
  }



  // Buscar todos os usuários
  static async findAll() {
    try {
      const users = await db.allAsync(
        'SELECT id, name, email, created_at FROM users'
      );
      return users;
    } catch (error) {
      throw error;
    }
  }



  // Atualizar usuário
  static async update(id, name, email) {
    try {
      await db.runAsync(
        'UPDATE users SET name = ?, email = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
        [name, email, id]
      );
      return await this.findById(id);
    } catch (error) {
      throw error;
    }
  }



  // Atualizar senha
  static async updatePassword(id, newPassword) {
    try {
      const hashedPassword = await bcrypt.hash(newPassword, 10);
      await db.runAsync(
        'UPDATE users SET password = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
        [hashedPassword, id]
      );
      return true;
    } catch (error) {
      throw error;
    }
  }



  // Deletar usuário
  static async delete(id) {
    try {
      await db.runAsync('DELETE FROM users WHERE id = ?', [id]);
      return true;
    } catch (error) {
      throw error;
    }
  }


  
  // Verificar senha
  static async verifyPassword(plainPassword, hashedPassword) {
    return await bcrypt.compare(plainPassword, hashedPassword);
  }
}

module.exports = User;