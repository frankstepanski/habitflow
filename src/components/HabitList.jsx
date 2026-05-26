import HabitCard from './HabitCard'
import styles from './HabitList.module.css'

function HabitList({ habits, onComplete, onDelete }) {
  if (habits.length === 0) {
    return (
      <section className={styles.listSection}>
        <h2 className={styles.sectionTitle}>Your Habits</h2>
        <div className={styles.emptyState}>
          <span className={styles.emptyIcon}>🌱</span>
          <p>No habits yet. Add your first one above!</p>
        </div>
      </section>
    )
  }

  const dailyHabits  = habits.filter((h) => h.frequency === 'daily')
  const weeklyHabits = habits.filter((h) => h.frequency === 'weekly')

  return (
    <section className={styles.listSection}>
      <h2 className={styles.sectionTitle}>
        Your Habits <span className={styles.countBadge}>{habits.length}</span>
      </h2>

      {dailyHabits.length > 0 && (
        <div className={styles.habitGroup}>
          <h3 className={styles.groupLabel}>📅 Daily</h3>
          <div className={styles.habitList}>
            {dailyHabits.map((habit) => (
              <HabitCard key={habit.id} habit={habit} onComplete={onComplete} onDelete={onDelete} />
            ))}
          </div>
        </div>
      )}

      {weeklyHabits.length > 0 && (
        <div className={styles.habitGroup}>
          <h3 className={styles.groupLabel}>📆 Weekly</h3>
          <div className={styles.habitList}>
            {weeklyHabits.map((habit) => (
              <HabitCard key={habit.id} habit={habit} onComplete={onComplete} onDelete={onDelete} />
            ))}
          </div>
        </div>
      )}
    </section>
  )
}

export default HabitList
