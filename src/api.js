const API_BASE = (import.meta.env.VITE_API_URL ?? '/api').replace(/\/$/, '')

export async function apiFetch(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, options)
  if (!response.ok) throw new Error(`Falha na API (${response.status}).`)
  return response.status === 204 ? null : response.json()
}

export async function autenticar(nome, email) {
  const usuarios = await apiFetch('/usuarios')
  const usuario = usuarios.find(item => item.nome?.trim().toLowerCase() === nome.trim().toLowerCase() && item.email?.trim().toLowerCase() === email.trim().toLowerCase())
  if (!usuario) throw new Error('Nome e e-mail não encontrados no banco de dados.')
  return usuario
}
