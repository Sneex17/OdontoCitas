import { useState } from 'react'
import { clearSession, readSession, saveSession, type SessionUser } from './auth/session'
import Home from './pages/Home/Home'
import Login from './pages/Login/Login'

function App() {
  const [user, setUser] = useState<SessionUser | null>(readSession)

  function handleLogin(next: SessionUser) {
    saveSession(next)
    setUser(next)
  }

  function handleLogout() {
    clearSession()
    setUser(null)
  }

  return user ? <Home user={user} onLogout={handleLogout} /> : <Login onLogin={handleLogin} />
}

export default App
