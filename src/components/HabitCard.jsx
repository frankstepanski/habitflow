import {
  getLast7Days,
  wasCompletedOnDate,
  wasCompletedThisWeek,
  isCompletedToday,
  calculateStreak,
  getDayLabel,
  getToday,
} from '../utils/dateHelpers'
import styles from './HabitCard.module.css'

function HabitCard({ habit, onComplete, onDelete }) {
  const { id, name, frequency, completedDates, createdAt } = habit

  const today        = getToday()
  const doneToday    = isCompletedToday(completedDates)
  const last7        = getLast7Days()
  const streak       = frequency === 'daily' ? calculateStreak(completedDates) : null
  const doneThisWeek = frequency === 'weekly' ? wasCompletedThisWeek(completedDates) : null

  const statusLabel = frequency === 'daily'
    ? (doneToday    ? '✓ Done today'     : '○ Not done yet')
    : (doneThisWeek ? '✓ Done this week' : '○ Not done this week')

  const statusStyle = (frequency === 'daily' ? doneToday : doneThisWeek)
    ? styles.statusDone
    : styles.statusPending

  const freqStyle = frequency === 'daily' ? styles.freqDaily : styles.freqWeekly

  // Map dot state names to CSS module classes
  const dotStyleMap = {
    'dot-done':    styles.dotDone,
    'dot-missed':  styles.dotMissed,
    'dot-pending': styles.dotPending,
    'dot-empty':   styles.dotEmpty,
  }

  function streakEmoji(s) {
    if (s >= 7) return '🔥'
    if (s >= 3) return '⚡'
    if (s >= 1) return '✨'
    return '💤'
  }

  return (
    <article className={`${styles.habitCard} ${doneToday ? styles.cardDone : ''}`}>

      <div className={styles.cardTop}>
        <div className={styles.cardLeft}>
          <h3 className={styles.habitName}>{name}</h3>
          <div className={styles.badges}>
            <span className={`${styles.freqBadge} ${freqStyle}`}>{frequency}</span>
            <span className={`${styles.statusBadge} ${statusStyle}`}>{statusLabel}</span>
          </div>
        </div>
        <button className={styles.deleteBtn} onClick={() => onDelete(id)} aria-label={`Delete ${name}`}>✕</button>
      </div>

      {/* 7-day history dots */}
      <div className={styles.historyRow}>
        {last7.map((day) => {
          const completed = wasCompletedOnDate(completedDates, day)
          const isToday   = day === today
          const existed   = day >= createdAt

          let dotKey = 'dot-empty'
          let dotLabel = '—'

          if (existed) {
            if (completed) {
              dotKey = 'dot-done'; dotLabel = '✓'
            } else if (isToday) {
              dotKey = 'dot-pending'; dotLabel = '·'
            } else {
              dotKey = 'dot-missed'; dotLabel = '✗'
            }
          }

          return (
            <div key={day} className={styles.dayColumn}>
              <span className={`${styles.dot} ${dotStyleMap[dotKey]}`}>{dotLabel}</span>
              <span className={styles.dayLabel}>{getDayLabel(day)}</span>
            </div>
          )
        })}
      </div>

      <div className={styles.cardBottom}>
        {frequency === 'daily' && (
          <span className={styles.streakInfo}>{streakEmoji(streak)} {streak} day streak</span>
        )}
        <span className={styles.totalInfo}>{completedDates.length} total</span>
        <button
          className={`${styles.completeBtn} ${doneToday ? styles.btnDone : ''}`}
          onClick={() => onComplete(id)}
          disabled={doneToday}
        >
          {doneToday ? 'Done ✓' : 'Mark Complete'}
        </button>
      </div>
    </article>
  )
}

export default HabitCard
