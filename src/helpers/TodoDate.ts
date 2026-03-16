function formatDate(dateStr: string) {
  const date = new Date(dateStr + 'T00:00:00') // evita desfase de timezone
  return date.toLocaleDateString('es-PE', { day: 'numeric', month: 'short' })
}

export function getDueDateStatus(dateStr: string) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const due = new Date(dateStr + 'T00:00:00')

  const diffDays = Math.ceil((due.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))

  if (diffDays < 0) return { label: 'Vencida', class: 'text-red-400' }
  if (diffDays === 0) return { label: 'Hoy', class: 'text-yellow-400' }
  if (diffDays === 1) return { label: 'Mañana', class: 'text-yellow-300' }
  return { label: formatDate(dateStr), class: 'text-gray-500' }
}