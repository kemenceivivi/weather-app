const longDayFormatter = new Intl.DateTimeFormat('hu-HU', { weekday: 'long' })
const shortDayFormatter = new Intl.DateTimeFormat('hu-HU', { weekday: 'short' })

function capitalize(text: string) {
  return text.charAt(0).toUpperCase() + text.slice(1)
}

function toLocalDate(date: string) {
  return new Date(`${date}T00:00`)
}

export function formatDayName(date: string) {
  return capitalize(longDayFormatter.format(toLocalDate(date)))
}

export function formatShortDayName(date: string) {
  return capitalize(shortDayFormatter.format(toLocalDate(date)))
}
