# Sistema de Login CRUD - Estrutura de Pastas

```
login-system/
│
├── backend/
│   ├── config/
│   │   └── database.js          # Configuração do banco de dados
│   ├── controllers/
│   │   └── authController.js    # Lógica de autenticação
│   ├── models/
│   │   └── User.js               # Model de usuário
│   ├── routes/
│   │   └── authRoutes.js         # Rotas de autenticação
│   ├── middleware/
│   │   └── auth.js               # Middleware de autenticação
│   ├── database.sqlite           # Banco SQLite (criado automaticamente)
│   ├── server.js                 # Servidor principal
│   └── package.json              # Dependências do backend
│
├── frontend/
│   ├── css/
│   │   └── style.css             # Estilos customizados
│   ├── js/
│   │   └── script.js             # Lógica do frontend
│   ├── index.html                # Página de login
│   ├── register.html             # Página de registro
│   └── dashboard.html            # Página após login
│
└── README.md                     # Documentação do projeto
```

## Descrição das Pastas

### Backend
- **config/**: Configurações do projeto (banco de dados, variáveis de ambiente)
- **controllers/**: Lógica de negócio e manipulação de requisições
- **models/**: Estrutura de dados e interação com o banco
- **routes/**: Definição de endpoints da API
- **middleware/**: Funções intermediárias (autenticação, validação)

### Frontend
- **css/**: Arquivos de estilo
- **js/**: Scripts JavaScript
- **HTML files**: Páginas da aplicação

## Tecnologias Utilizadas

- **Backend**: Node.js, Express, SQLite3, bcrypt, jsonwebtoken
- **Frontend**: HTML5, CSS3 (Tailwind CDN), JavaScript (Vanilla)
- **Banco de Dados**: SQLite3 (facilmente substituível por MySQL, PostgreSQL, etc.)