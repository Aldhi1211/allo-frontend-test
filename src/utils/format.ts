const FALLBACK = 'Not available'

export function formatCost (value: number | null): string {
  if (value == null) return FALLBACK
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value)
}

export function formatDate (value: string | null): string {
  if (!value) return FALLBACK
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
}

export function formatText (value: string | null): string {
  return value ?? FALLBACK
}
