// frontend/js/script.js

const API_URL = 'http://localhost:3000/api/auth';

// Utility: Mostrar mensagem
function showMessage(message, type = 'info') {
  const messageEl = document.getElementById('message');
  if (!messageEl) return;

  messageEl.textContent = message;
  messageEl.className = `message-${type} p-4 rounded-lg mb-4`;
  messageEl.classList.remove('hidden');

  setTimeout(() => {
    messageEl.classList.add('hidden');
  }, 5000);
}

// Utility: Obter token
function getToken() {
  return localStorage.getItem('token');
}

// Utility: Salvar token
function saveToken(token) {
  localStorage.setItem('token', token);
}

// Utility: Remover token
function removeToken() {
  localStorage.removeItem('token');
}

// Utility: Verificar autenticação
function isAuthenticated() {
  return !!getToken();
}


// Utility: Redirecionar se não autenticado
function requireAuth() {
  if (!isAuthenticated()) {
    window.location.href = 'index.html';
  }
}


// Utility: Redirecionar se já autenticado
function requireGuest() {
  if (isAuthenticated()) {
    window.location.href = 'dashboard.html';
  }
}

// Utility: Fazer requisição com autenticação
async function fetchWithAuth(url, options = {}) {
  const token = getToken();
  
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  try {
    const response = await fetch(url, {
      ...options,
      headers
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Erro na requisição');
    }

    return data;
  } catch (error) {
    throw error;
  }
}



// ==================== PÁGINA DE LOGIN ====================
if (document.getElementById('loginForm')) {
  requireGuest();

  const loginForm = document.getElementById('loginForm');

  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    try {
      const data = await fetchWithAuth(`${API_URL}/login`, {
        method: 'POST',
        body: JSON.stringify({ email, password })
      });

      saveToken(data.token);
      showMessage('Login realizado com sucesso!', 'success');
      
      setTimeout(() => {
        window.location.href = 'dashboard.html';
      }, 1000);
    } catch (error) {
      showMessage(error.message, 'error');
    }
  });
}



// ==================== PÁGINA DE REGISTRO ====================
if (document.getElementById('registerForm')) {
  requireGuest();

  const registerForm = document.getElementById('registerForm');

  registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    try {
      const data = await fetchWithAuth(`${API_URL}/register`, {
        method: 'POST',
        body: JSON.stringify({ name, email, password })
      });

      saveToken(data.token);
      showMessage('Cadastro realizado com sucesso!', 'success');
      
      setTimeout(() => {
        window.location.href = 'dashboard.html';
      }, 1000);
    } catch (error) {
      showMessage(error.message, 'error');
    }
  });
}



// ==================== PÁGINA DE DASHBOARD ====================
if (document.getElementById('profileInfo')) {
  requireAuth();

  let currentUser = null;

  // Carregar perfil do usuário
  async function loadProfile() {
    try {
      const data = await fetchWithAuth(`${API_URL}/profile`);
      currentUser = data.user;

      document.getElementById('userId').textContent = currentUser.id;
      document.getElementById('userName').textContent = currentUser.name;
      document.getElementById('userEmail').textContent = currentUser.email;
      document.getElementById('userCreated').textContent = new Date(currentUser.created_at).toLocaleDateString('pt-BR');
    } catch (error) {
      showMessage('Erro ao carregar perfil', 'error');
      removeToken();
      window.location.href = 'index.html';
    }
  }




  // Carregar lista de usuários
  async function loadUsers() {
    try {
      const data = await fetchWithAuth(`${API_URL}/users`);
      const usersList = document.getElementById('usersList');

      if (data.users.length === 0) {
        usersList.innerHTML = '<p class="text-gray-600">Nenhum usuário encontrado</p>';
        return;
      }

      usersList.innerHTML = data.users.map(user => `
        <div class="user-card border border-gray-200 rounded-lg p-4 hover:shadow-md transition">
          <div class="flex justify-between items-center">
            <div>
              <h3 class="font-semibold text-gray-800">${user.name}</h3>
              <p class="text-sm text-gray-600">${user.email}</p>
              <p class="text-xs text-gray-500 mt-1">ID: ${user.id}</p>
            </div>
            <span class="badge badge-primary">Usuário</span>
          </div>
        </div>
      `).join('');
    } catch (error) {
      showMessage('Erro ao carregar usuários', 'error');
    }
  }



  // Logout
  document.getElementById('logoutBtn').addEventListener('click', () => {
    removeToken();
    window.location.href = 'index.html';
  });




  // Editar perfil
  document.getElementById('editProfileBtn').addEventListener('click', () => {
    document.getElementById('editName').value = currentUser.name;
    document.getElementById('editEmail').value = currentUser.email;
    document.getElementById('editModal').classList.add('show');
  });

  document.getElementById('cancelEditBtn').addEventListener('click', () => {
    document.getElementById('editModal').classList.remove('show');
  });

  document.getElementById('editForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.getElementById('editName').value;
    const email = document.getElementById('editEmail').value;

    try {
      await fetchWithAuth(`${API_URL}/users/${currentUser.id}`, {
        method: 'PUT',
        body: JSON.stringify({ name, email })
      });

      showMessage('Perfil atualizado com sucesso!', 'success');
      document.getElementById('editModal').classList.remove('show');
      await loadProfile();
      await loadUsers();
    } catch (error) {
      showMessage(error.message, 'error');
    }
  });




  // Deletar conta
  document.getElementById('deleteAccountBtn').addEventListener('click', async () => {
    if (!confirm('Tem certeza que deseja deletar sua conta? Esta ação não pode ser desfeita.')) {
      return;
    }

    try {
      await fetchWithAuth(`${API_URL}/users/${currentUser.id}`, {
        method: 'DELETE'
      });

      showMessage('Conta deletada com sucesso!', 'success');
      setTimeout(() => {
        removeToken();
        window.location.href = 'index.html';
      }, 1500);
    } catch (error) {
      showMessage(error.message, 'error');
    }
  });



  
  // Carregar dados iniciais
  loadProfile();
  loadUsers();
}