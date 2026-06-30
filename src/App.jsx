import { useState } from 'react'
import SplashPage from './pages/SplashPage'
import NavBar from './components/NavBar'
import HomePage from './pages/HomePage'
import ExperiencePage from './pages/ExperiencePage'
import TicketsPage from './pages/TicketsPage'
import InsightsPage from './pages/InsightsPage'
import MorePage from './pages/MorePage'
import './sonics.css'

export default function App() {
  const [showSplash, setShowSplash] = useState(true)
  const [activePage, setActivePage] = useState('home')

  if (showSplash) {
    return <SplashPage onEnter={() => setShowSplash(false)} />
  }

  return (
    <div style={{ fontFamily: "-apple-system, 'Segoe UI', system-ui, sans-serif" }}>
      <NavBar active={activePage} onNavigate={setActivePage} />

      {activePage === 'home'       && <HomePage       onNavigate={setActivePage} />}
      {activePage === 'experience' && <ExperiencePage onNavigateToTickets={() => setActivePage('tickets')} />}
      {activePage === 'tickets'    && <TicketsPage />}
      {activePage === 'insights'   && <InsightsPage />}
      {activePage === 'more'       && <MorePage       onNavigate={setActivePage} />}
    </div>
  )
}
