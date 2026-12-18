import type { SessionUser } from '../../auth/session'
import './Home.css'

interface HomeProps {
  user: SessionUser
  hint: string
}

function Home({ user, hint }: HomeProps) {
  return (
    <section className="home">
      <h1>Hola, {user.name}</h1>
      <p>Te damos la bienvenida a OdontoCitas. {hint}</p>
    </section>
  )
}

export default Home
