const API_BASE = '/api/auth';

async function request(endpoint, options = {}) {
  const token = localStorage.getItem('crypto_token');

  const res = await fetch(`${API_BASE}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    ...options,
  });

  const text = await res.text();
  let data = {};
  
  if (text) {
    try {
      data = JSON.parse(text);
    } catch (err) {
      if (!res.ok) {
        throw new Error(`Backend response invalid (Status ${res.status}). Is the Node server running?`);
      }
    }
  }

  if (!res.ok) {
    if (res.status === 502 || res.status === 504) {
      throw new Error(`Cannot reach Backend (Status ${res.status}). Ensure Node and MongoDB are running!`);
    }
    throw new Error(data.message || `Server error (Status ${res.status}).`);
  }

  return data;
}

export async function apiLogin(email, password) {
  const data = await request('/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
  localStorage.setItem('crypto_token', data.token);
  localStorage.setItem('crypto_user', JSON.stringify(data.user));
  return data;
}

export async function apiRegister(name, email, password) {
  const data = await request('/register', {
    method: 'POST',
    body: JSON.stringify({ name, email, password }),
  });
  localStorage.setItem('crypto_token', data.token);
  localStorage.setItem('crypto_user', JSON.stringify(data.user));
  return data;
}

export async function apiGetMe() {
  return request('/me');
}

export function apiLogout() {
  localStorage.removeItem('crypto_token');
  localStorage.removeItem('crypto_user');
}
