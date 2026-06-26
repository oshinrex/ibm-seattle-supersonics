import { useState } from 'react'
import NavBar from './components/NavBar'
import HomePage from './pages/HomePage'
import ExperiencePage from './pages/ExperiencePage'
import TicketsPage from './pages/TicketsPage'
import InsightsPage from './pages/InsightsPage'
import './sonics.css'

export default function App() {
  const [activePage, setActivePage] = useState('home')

  return (
    <div style={{ fontFamily: "system-ui, 'Segoe UI', Roboto, sans-serif" }}>
      <NavBar active={activePage} onNavigate={setActivePage} />

      {activePage === 'home'       && <HomePage onNavigate={setActivePage} />}
      {activePage === 'experience' && <ExperiencePage onNavigateToTickets={() => setActivePage('tickets')} />}
      {activePage === 'tickets'    && <TicketsPage />}
      {activePage === 'insights'   && <InsightsPage />}
    </div>
  )
}
