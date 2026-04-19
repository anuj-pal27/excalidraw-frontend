import { api } from './client'

function formatError(data, status) {
  if (!data || typeof data !== 'object') {
    return status === 401 ? 'Invalid email or password.' : 'Request failed.'
  }
  if (Array.isArray(data.errors)) return data.errors.join(' ')
  if (typeof data.error === 'string') return data.error
  if (typeof data.message === 'string') return data.message
  return 'Request failed.'
}

export async function loginRequest(email, password) {
  const { data, status } = await api.post(
    '/users/login',
    { user: { email, password } },
    { validateStatus: () => true },
  )
  if (status >= 200 && status < 300 && data.token) return data
  throw new Error(formatError(data, status))
}

export async function signupRequest({ email, password, name }) {
  const user = { email, password }
  if (name) user.name = name
  const { data, status } = await api.post(
    '/users',
    { user },
    { validateStatus: () => true },
  )
  if (status >= 200 && status < 300 && data.token) return data
  throw new Error(formatError(data, status))
}
