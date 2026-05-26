// ─────────────────────────────────────────────────────────────────────────────
// dateHelpers.js
// All date-related helper functions in one place.
// ─────────────────────────────────────────────────────────────────────────────

/** Returns today as "2025-05-22" */
export function getToday() {
  return new Date().toISOString().split('T')[0]
}

/** Returns the last 7 day strings ending with today */
export function getLast7Days() {
  const days = []
  for (let i = 6; i >= 0; i--) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    days.push(d.toISOString().split('T')[0])
  }
  return days
}

/** Returns the 7 days of the current Mon–Sun week */
export function getCurrentWeekDays() {
  const today = new Date()
  const day = today.getDay()
  const diffToMonday = day === 0 ? -6 : 1 - day
  const monday = new Date(today)
  monday.setDate(today.getDate() + diffToMonday)
  const week = []
  for (let i = 0; i < 7; i++) {
    const d = new Date(monday)
    d.setDate(monday.getDate() + i)
    week.push(d.toISOString().split('T')[0])
  }
  return week
}

/** Was the habit completed on a specific date? */
export function wasCompletedOnDate(completedDates, date) {
  return completedDates.includes(date)
}

/** Was the habit completed at least once this week? (for weekly habits) */
export function wasCompletedThisWeek(completedDates) {
  const weekDays = getCurrentWeekDays()
  return weekDays.some((day) => completedDates.includes(day))
}

/** Is today's date already in completedDates? */
export function isCompletedToday(completedDates) {
  return completedDates.includes(getToday())
}

/**
 * Calculates current consecutive-day streak for a daily habit.
 * Streak resets if there's a gap of more than one day.
 */
export function calculateStreak(completedDates) {
  if (completedDates.length === 0) return 0

  const sorted = [...completedDates].sort((a, b) => (a > b ? -1 : 1))
  const today = getToday()
  const yesterday = new Date()
  yesterday.setDate(yesterday.getDate() - 1)
  const yesterdayStr = yesterday.toISOString().split('T')[0]

  if (sorted[0] !== today && sorted[0] !== yesterdayStr) return 0

  let streak = 1
  for (let i = 1; i < sorted.length; i++) {
    const current = new Date(sorted[i - 1])
    current.setDate(current.getDate() - 1)
    if (current.toISOString().split('T')[0] === sorted[i]) {
      streak++
    } else {
      break
    }
  }
  return streak
}

/** Returns short weekday label: "Mon", "Tue", etc. */
export function getDayLabel(dateStr) {
  const d = new Date(dateStr + 'T00:00:00')
  return d.toLocaleDateString('en-US', { weekday: 'short' })
}
