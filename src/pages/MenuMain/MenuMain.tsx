import { useEffect, useId, useState } from 'react'
import type { SessionUser } from '../../auth/session'
import Home from '../Home/Home'
import SectionView from './SectionView'
import { SECTIONS, type Section, type SectionId } from './sections'
import './MenuMian.css'

interface MenuMainProps {
  user: SessionUser
  onLogout: () => void
}

function MenuMain({ user, onLogout }: MenuMainProps) {
  const sidebarId = useId()
  const [activeId, setActiveId] = useState<SectionId>('inicio')
  const [menuOpen, setMenuOpen] = useState(false)

  const active: Section = SECTIONS.find((s) => s.id === activeId) ?? SECTIONS[0]

  useEffect(() => {
    if (!menuOpen) return
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  function selectSection(id: SectionId) {
    setActiveId(id)
    setMenuOpen(false)
  }

  return (
    <div className={`shell${menuOpen ? ' shell--menu-open' : ''}`}>
      <header className="topbar">
        <button
          type="button"
          className="menu-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          aria-controls={sidebarId}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>

        <span className="brand">OdontoCitas</span>

        <div className="topbar-user">
          <span className="topbar-name" title={user.email}>
            {user.name}
          </span>
          <button type="button" className="btn-logout" onClick={onLogout}>
            Cerrar sesión
          </button>
        </div>
      </header>

      <nav id={sidebarId} className="sidebar" aria-label="Menú principal">
        <ul>
          {SECTIONS.map((section) => (
            <li key={section.id}>
              <button
                type="button"
                className="nav-item"
                aria-current={section.id === activeId ? 'page' : undefined}
                onClick={() => selectSection(section.id)}
              >
                {section.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="backdrop" onClick={() => setMenuOpen(false)} aria-hidden="true" />

      <main className="content">
        {active.id === 'inicio' ? (
          <Home user={user} hint={active.description} />
        ) : (
          <SectionView section={active} />
        )}
      </main>
    </div>
  )
}

export default MenuMain
