import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Deterministic number formatting with dot as thousands separator (no locale dependency) */
export function formatNumber(num: number): string {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")
}

/** Deterministic currency formatting: $1.234 */
export function formatCurrency(num: number): string {
  return `$${formatNumber(num)}`
}

/** Deterministic date formatting: "18 feb 2026" */
export function formatDateShort(date: Date): string {
  const months = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"]
  const d = new Date(date)
  return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`
}

/** Deterministic time formatting: "09:30" */
export function formatTime(date: Date): string {
  const d = new Date(date)
  return `${d.getHours().toString().padStart(2, "0")}:${d.getMinutes().toString().padStart(2, "0")}`
}
