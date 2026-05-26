import { isCompletedToday, wasCompletedThisWeek, calculateStreak, getLast7Days } from '../utils/dateHelpers'
import styles from './StatsPanel.module.css'

function StatsPanel({ habits }) {
  const total = habits.length

  const doneCount = habits.filter((h) =>
    h.frequency === 'daily'
      ? isCompletedToday(h.completedDates)
      : wasCompletedThisWeek(h.completedDates)
  ).length

  const last7 = getLast7Days()
  const thisWeekCount = habits.reduce((sum, h) => {
  return sum + h.completedDates.filter((d) => last7.includes(d)).length
  }, 0)

  const dailyHabits = habits.filter((h) => h.frequency === 'daily')
  const bestStreak = dailyHabits.length > 0
    ? Math.max(...dailyHabits.map((h) => calculateStreak(h.completedDates)))
    : 0

  const rate = total > 0 ? Math.round((doneCount / total) * 100) : 0

  return (
    <section className={styles.statsPanel}>
      <h2 className={styles.statsTitle}>Overview</h2>
      <div className={styles.statsGrid}>
        <StatCard icon="📋" value={total}                   label="Total Habits" />
        <StatCard icon="✅" value={`${doneCount}/${total}`} label="Done Today"   highlight={doneCount === total && total > 0} />
        <StatCard icon="📊" value={thisWeekCount}            label="This Week" />
        <StatCard icon="🔥" value={`${bestStreak} days`}    label="Best Streak" />
      </div>

      {total > 0 && (
        <div className={styles.progressWrap}>
          <div className={styles.progressLabel}>
            <span>Today's Progress</span>
            <span>{rate}%</span>
          </div>
          <div className={styles.progressBar}>
            <div className={styles.progressFill} style={{ width: `${rate}%` }} />
          </div>
        </div>
      )}
    </section>
  )
}

function StatCard({ icon, value, label, highlight }) {
  return (
    <div className={`${styles.statCard} ${highlight ? styles.statHighlight : ''}`}>
      <span className={styles.statIcon}>{icon}</span>
      <span className={styles.statValue}>{value}</span>
      <span className={styles.statLabel}>{label}</span>
    </div>
  )
}

export default StatsPanel
