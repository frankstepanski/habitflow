import { useState } from 'react'
import styles from './HabitForm.module.css'

function HabitForm({ onAddHabit }) {
  const [name, setName]           = useState('')
  const [frequency, setFrequency] = useState('daily')
  const [error, setError]         = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const trimmed = name.trim()
    if (!trimmed) {
      setError('Please enter a habit name.')
      return
    }
    onAddHabit(trimmed, frequency)
    setName('')
    setFrequency('daily')
    setError('')
  }

  return (
    <section className={styles.formSection}>
      <h2 className={styles.sectionTitle}>Add a New Habit</h2>

      <form className={styles.habitForm} onSubmit={handleSubmit}>
        <div className={styles.fieldGroup}>
          <label htmlFor="habit-name">Habit Name</label>
          <input
            id="habit-name"
            type="text"
            className={styles.textInput}
            placeholder="e.g. Drink water, Exercise, Read…"
            value={name}
            onChange={(e) => {
              setName(e.target.value)
              if (error) setError('')
            }}
          />
        </div>

        <div className={styles.fieldGroup}>
          <label htmlFor="frequency">Frequency</label>
          <select
            id="frequency"
            className={styles.selectInput}
            value={frequency}
            onChange={(e) => setFrequency(e.target.value)}
          >
            <option value="daily">Daily — must complete every day</option>
            <option value="weekly">Weekly — at least once per week</option>
          </select>
        </div>

        <button type="submit" className={styles.addBtn}>+ Add Habit</button>
        {error && <p className={styles.formError}>⚠ {error}</p>}
      </form>
    </section>
  )
}

export default HabitForm
