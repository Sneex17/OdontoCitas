export interface SessionUser {
  name: string
  email: string
}

const SESSION_KEY = 'odontocitas.session'

function isSessionUser(value: unknown): value is SessionUser {
  if (typeof value !== 'object' || value === null) return false
  const record = value as Record<string, unknown>
  return typeof record.name === 'string' && typeof record.email === 'string'
}

export function readSession(): SessionUser | null {
  const raw = sessionStorage.getItem(SESSION_KEY)
  if (raw === null) return null
  try {
    const parsed: unknown = JSON.parse(raw)
    return isSessionUser(parsed) ? parsed : null
  } catch {
    return null
  }
}

export function saveSession(user: SessionUser): void {
  // Solo se guardan nombre y correo, nunca la contraseña.
  sessionStorage.setItem(SESSION_KEY, JSON.stringify({ name: user.name, email: user.email }))
}

export function clearSession(): void {
  sessionStorage.removeItem(SESSION_KEY)
}
