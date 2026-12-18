import { useId, useState, type FormEvent } from 'react'
import { MOCK_USER } from '../../auth/mockUser'
import type { SessionUser } from '../../auth/session'
import './Login.css'

interface LoginProps {
  onLogin: (user: SessionUser) => void
}

interface FieldErrors {
  email?: string
  password?: string
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(email: string, password: string): FieldErrors {
  const errors: FieldErrors = {}
  if (email.trim() === '') {
    errors.email = 'Ingresa tu correo electrónico.'
  } else if (!EMAIL_PATTERN.test(email.trim())) {
    errors.email = 'Ingresa un correo electrónico válido.'
  }
  if (password === '') {
    errors.password = 'Ingresa tu contraseña.'
  } else if (password.length < 6) {
    errors.password = 'La contraseña debe tener al menos 6 caracteres.'
  }
  return errors
}

function Login({ onLogin }: LoginProps) {
  const id = useId()
  const emailId = `${id}-email`
  const passwordId = `${id}-password`

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [authError, setAuthError] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setAuthError('')

    const fieldErrors = validate(email, password)
    setErrors(fieldErrors)
    if (fieldErrors.email || fieldErrors.password) {
      const firstInvalid = fieldErrors.email ? emailId : passwordId
      document.getElementById(firstInvalid)?.focus()
      return
    }

    const matches =
      email.trim().toLowerCase() === MOCK_USER.email.toLowerCase() &&
      password === MOCK_USER.password

    if (!matches) {
      setAuthError('Correo o contraseña incorrectos.')
      return
    }

    onLogin({ name: MOCK_USER.name, email: MOCK_USER.email })
  }

  return (
    <main className="login">
      <section className="login-card" aria-labelledby={`${id}-title`}>
        <header className="login-header">
          <svg className="login-logo" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M7.5 3C5 3 3 5 3 7.8c0 2.3.9 3.7 1.6 5.4.6 1.5.8 3.3 1.2 5.2.3 1.6.9 2.6 1.9 2.6 1.4 0 1.6-1.9 2-3.6.3-1.3.8-2.2 2.3-2.2s2 .9 2.3 2.2c.4 1.7.6 3.6 2 3.6 1 0 1.6-1 1.9-2.6.4-1.9.6-3.7 1.2-5.2.7-1.7 1.6-3.1 1.6-5.4C21 5 19 3 16.5 3c-1.9 0-2.9 1-4.5 1S9.4 3 7.5 3Z" />
          </svg>
          <h1 id={`${id}-title`}>OdontoCitas</h1>
          <p>Inicia sesión para gestionar tus citas</p>
        </header>

        <form className="login-form" onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label htmlFor={emailId}>Correo electrónico</label>
            <input
              id={emailId}
              type="email"
              name="email"
              autoComplete="username"
              inputMode="email"
              spellCheck={false}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={errors.email ? true : undefined}
              aria-describedby={errors.email ? `${emailId}-error` : undefined}
            />
            {errors.email && (
              <p id={`${emailId}-error`} className="field-error">
                {errors.email}
              </p>
            )}
          </div>

          <div className="field">
            <label htmlFor={passwordId}>Contraseña</label>
            <div className="password-wrapper">
              <input
                id={passwordId}
                type={showPassword ? 'text' : 'password'}
                name="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                aria-invalid={errors.password ? true : undefined}
                aria-describedby={errors.password ? `${passwordId}-error` : undefined}
              />
              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowPassword((v) => !v)}
                aria-controls={passwordId}
                aria-pressed={showPassword}
              >
                {showPassword ? 'Ocultar' : 'Mostrar'}
              </button>
            </div>
            {errors.password && (
              <p id={`${passwordId}-error`} className="field-error">
                {errors.password}
              </p>
            )}
          </div>

          <div className="form-alert" role="alert">
            {authError}
          </div>

          <button type="submit" className="btn-primary">
            Iniciar sesión
          </button>
        </form>

        <p className="demo-note">
          Prueba: <span>{MOCK_USER.email}</span> · <span>{MOCK_USER.password}</span>
        </p>
      </section>
    </main>
  )
}

export default Login
