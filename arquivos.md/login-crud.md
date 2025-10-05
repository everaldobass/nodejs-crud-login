# 🔐 Sistema CRUD de Login - Node.js + SQLite3

Sistema completo de autenticação e gerenciamento de usuários com Node.js, Express, SQLite3 e interface web responsiva.

## 📋 Funcionalidades

- ✅ Registro de usuários com validação
- ✅ Login com autenticação JWT
- ✅ Dashboard protegido
- ✅ Visualização de perfil
- ✅ Edição de dados do usuário
- ✅ Exclusão de conta
- ✅ Lista de todos os usuários
- ✅ Senhas criptografadas com bcrypt
- ✅ Interface responsiva com Tailwind CSS

## 🛠️ Tecnologias Utilizadas

### Backend
- Node.js
- Express.js
- SQLite3
- bcryptjs (criptografia de senhas)
- jsonwebtoken (JWT)
- CORS

### Frontend
- HTML5
- CSS3
- JavaScript (Vanilla)
- Tailwind CSS

## 📁 Estrutura do Projeto

```
login-system/
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── controllers/
│   │   └── authController.js
│   ├── models/
│   │   └── User.js
│   ├── routes/
│   │   └── authRoutes.js
│   ├── middleware/
│   │   └── auth.js
│   ├── server.js
│   └── package.json
└── frontend/
    ├── css/
    │   └── style.css
    ├── js/
    │   └── script.js
    ├── index.html
    ├── register.html
    └── dashboard.html
```

## 🚀 Como Executar

### 1. Instalar Dependências

```bash
cd backend
npm install
```

### 2. Iniciar o Servidor

```bash
npm start
# ou para desenvolvimento com auto-reload
npm run dev
```

### 3. Acessar a Aplicação

Abra seu navegador e acesse:
```
http://localhost:3000
```

## 📡 Endpoints da API

### Rotas Públicas

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| POST | `/api/auth/register` | Registrar novo usuário |
| POST | `/api/auth/login` | Fazer login |

### Rotas Protegidas (Requerem Token)

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/api/auth/profile` | Buscar perfil do usuário |
| GET | `/api/auth/users` | Listar todos os usuários |
| PUT | `/api/auth/users/:id` | Atualizar usuário |
| DELETE | `/api/auth/users/:id` | Deletar usuário |

## 🔑 Exemplos de Requisições

### Registro

```bash
POST /api/auth/register
Content-Type: application/json

{
  "name": "João Silva",
  "email": "joao@email.com",
  "password": "senha123"
}
```

### Login

```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "joao@email.com",
  "password": "senha123"
}
```

### Buscar Perfil (com token)

```bash
GET /api/auth/profile
Authorization: Bearer SEU_TOKEN_AQUI
```

## 🔄 Migrar para Outros Bancos de Dados

### MySQL

```javascript
// backend/config/database.js
const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'sua_senha',
  database: 'login_system',
  waitForConnections: true,
  connectionLimit: 10
});

module.exports = pool;
```

### PostgreSQL

```javascript
// backend/config/database.js
const { Pool } = require('pg');

const pool = new Pool({
  host: 'localhost',
  user: 'postgres',
  password: 'sua_senha',
  database: 'login_system',
  port: 5432
});

module.exports = pool;
```

### MongoDB

```javascript
// backend/config/database.js
const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/login_system', {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

module.exports = mongoose;
```

## 🔒 Segurança

- Senhas criptografadas com bcrypt (10 rounds)
- Autenticação via JWT com expiração de 7 dias
- Validação de dados no backend
- CORS configurado
- Token armazenado no localStorage

## ⚠️ Importante para Produção

1. **Alterar JWT_SECRET**: Nunca use a chave padrão em produção
2. **HTTPS**: Use sempre HTTPS em produção
3. **Variáveis de Ambiente**: Use arquivo `.env` para configurações sensíveis
4. **Rate Limiting**: Implemente limitação de requisições
5. **Validação Avançada**: Use bibliotecas como Joi ou express-validator

## 📝 Criar arquivo .env

```env
PORT=3000
JWT_SECRET=sua_chave_secreta_super_segura_aqui
NODE_ENV=development
```

## 🎨 Personalização

- **Cores**: Edite as variáveis CSS em `style.css`
- **Layout**: Modifique as classes Tailwind nos arquivos HTML
- **Lógica**: Ajuste os controllers e models conforme necessário

## 📚 Aprendizados do Projeto

- Arquitetura MVC
- REST API
- Autenticação JWT
- CRUD completo
- Promises e Async/Await
- Manipulação de banco de dados
- Frontend moderno

## 🤝 Contribuindo

Sinta-se à vontade para abrir issues ou enviar pull requests!

## 📄 Licença

MIT

---

Desenvolvido com ❤️ usando Node.js e JavaScript

# 1. Criar as pastas
mkdir -p login-system/backend/config login-system/backend/controllers login-system/backend/models login-system/backend/routes login-system/backend/middleware login-system/frontend/css login-system/frontend/js

# 2. Entrar na pasta backend
cd login-system/backend

# 3. Instalar dependências
npm install

# 4. Iniciar servidor
npm start