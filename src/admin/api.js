const BASE = '/api';

async function request(path, { method = 'GET', body, isForm } = {}) {
  const headers = {};
  if (method !== 'GET') headers['X-Pacco-Admin'] = '1';
  if (body && !isForm) headers['Content-Type'] = 'application/json';

  const res = await fetch(`${BASE}${path}`, {
    method,
    credentials: 'include',
    headers,
    body: isForm ? body : body ? JSON.stringify(body) : undefined,
  });

  let data = null;
  try {
    data = await res.json();
  } catch {
    // no JSON body (e.g. a 204)
  }

  if (!res.ok) {
    throw new Error((data && data.error) || `Request failed (${res.status})`);
  }
  return data;
}

export const api = {
  login: (username, password) => request('/auth/login', { method: 'POST', body: { username, password } }),
  logout: () => request('/auth/logout', { method: 'POST' }),
  me: () => request('/auth/me'),

  listUsers: () => request('/users'),
  createUser: (username, password) => request('/users', { method: 'POST', body: { username, password } }),
  deleteUser: (id) => request(`/users/${id}`, { method: 'DELETE' }),

  listPages: () => request('/pages'),
  getPage: (id) => request(`/pages/${id}`),
  createPage: (payload) => request('/pages', { method: 'POST', body: payload }),
  updatePage: (id, payload) => request(`/pages/${id}`, { method: 'PUT', body: payload }),
  deletePage: (id) => request(`/pages/${id}`, { method: 'DELETE' }),

  listPublicPages: () => request('/pages/public'),
  getPublicPage: (slug) => request(`/pages/public/${slug}`),
  getSitePage: (slug) => request(`/site/page/${slug}`),
  getSiteNav: () => request('/site/nav'),

  uploadFiles: (files) => {
    const form = new FormData();
    for (const f of files) form.append('files', f);
    return request('/uploads', { method: 'POST', body: form, isForm: true });
  },
};
