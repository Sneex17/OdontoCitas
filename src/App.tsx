import { useState } from 'react'
import { clearSession, readSession, saveSession, type SessionUser } from './auth/session'
import Login from './pages/Login/Login'
import MenuMain from './pages/MenuMain/MenuMain'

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

  return user ? <MenuMain user={user} onLogout={handleLogout} /> : <Login onLogin={handleLogin} />
}

export default App
