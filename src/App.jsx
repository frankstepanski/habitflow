import { useState, useEffect } from 'react'
import HabitForm from './components/HabitForm'
import HabitList from './components/HabitList'
import StatsPanel from './components/StatsPanel'
import { getToday } from './utils/dateHelpers'
import './App.css'

const API_URL = 'http://localhost:3001/habits'

function App() {
  const [habits, setHabits]   = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState(null)

  // Load all habits from json-server when the app first opens
  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        setHabits(data)
        setLoading(false)
      })
      .catch(() => {
        setError('Cannot connect to json-server. Make sure you ran "npm run dev".')
        setLoading(false)
      })
  }, [])

  // Add a new habit — POST to json-server, then add the saved copy (with id) to state
  function handleAddHabit(name, frequency) {
    const newHabit = {
      name,
      frequency,
      completedDates: [],
      createdAt: getToday(),
    }

    fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newHabit),
    })
      .then((res) => res.json())
      .then((saved) => setHabits((prev) => [...prev, saved]))
      .catch(() => setError('Could not save habit. Is json-server running?'))
  }

  // Mark a habit complete for today — adds today's date to completedDates
  function handleComplete(id) {
    const today = getToday()

    setHabits((prev) =>
      prev.map((habit) => {
        if (habit.id !== id) return habit
        if (habit.completedDates.includes(today)) return habit // already done

        const updatedDates = [...habit.completedDates, today]
        const updated = { ...habit, completedDates: updatedDates }

        fetch(`${API_URL}/${id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ completedDates: updatedDates }),
        }).catch(() => setError('Could not save completion. Is json-server running?'))

        return updated
      })
    )
  }

  // Delete a habit — removes from json-server and from state
  function handleDelete(id) {
    fetch(`${API_URL}/${id}`, { method: 'DELETE' })
      .then(() => setHabits((prev) => prev.filter((h) => h.id !== id)))
      .catch(() => setError('Could not delete habit. Is json-server running?'))
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-inner">
          <div className="logo">
            <span className="logo-mark">✦</span>
            <h1>HabitFlow</h1>
          </div>
          <p className="tagline">Build better habits, one day at a time.</p>
          <p className="today-label">Today: {getToday()}</p>
        </div>
      </header>

      <main className="app-main">
        {error && (
          <div className="error-banner">
            ⚠ {error}
            <button className="dismiss" onClick={() => setError(null)}>✕</button>
          </div>
        )}

        <StatsPanel habits={habits} />
        <HabitForm onAddHabit={handleAddHabit} />

        {loading ? (
          <p className="loading">Loading your habits…</p>
        ) : (
          <HabitList
            habits={habits}
            onComplete={handleComplete}
            onDelete={handleDelete}
          />
        )}
      </main>

      <footer className="app-footer">
        QuickStart Capstone · React 19 + Vite 8 + json-server
      </footer>
    </div>
  )
}

export default App
