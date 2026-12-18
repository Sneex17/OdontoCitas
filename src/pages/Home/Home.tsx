import type { SessionUser } from '../../auth/session'
import './Home.css'

interface HomeProps {
  user: SessionUser
  onLogout: () => void
}

// Pantalla temporal tras iniciar sesión.
function Home({ user, onLogout }: HomeProps) {
  return (
    <main className="home">
      <section className="home-card">
        <p className="home-label">Sesión iniciada como</p>
        <h1>{user.name}</h1>
        <p className="home-email">{user.email}</p>
        <button type="button" className="btn-secondary" onClick={onLogout}>
          Cerrar sesión
        </button>
      </section>
    </main>
  )
}

export default Home
